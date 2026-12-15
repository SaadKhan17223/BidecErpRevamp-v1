import type { Field } from 'payload'

/**
 * Walks a document by its field config and visits every string that is
 * per-language: a text, textarea or rich-text field that is localized itself
 * or sits inside a localized parent (a page's whole layout is localized).
 * The visitor returns a replacement (or undefined to keep the value).
 */
export type Visit = (value: string, path: string) => string | undefined

const TEXT = new Set(['text', 'textarea', 'email'])
// Figures and sources are visited too: the visitor keeps any that has no Arabic (numbers, codes).
const SKIP_NAMES = new Set(['slug', 'url', 'href', 'anchor', 'blockName', 'id', 'icon'])

function walkRich(node: unknown, visit: Visit, path: string): unknown {
  if (!node || typeof node !== 'object') return node
  const n = node as Record<string, unknown>
  const out: Record<string, unknown> = Array.isArray(node) ? ([] as unknown as Record<string, unknown>) : { ...n }
  if (Array.isArray(node)) return node.map((c, i) => walkRich(c, visit, `${path}[${i}]`))
  if (n.type === 'text' && typeof n.text === 'string' && n.text.trim()) {
    const r = visit(n.text, path)
    if (r !== undefined) out.text = r
  }
  if (Array.isArray(n.children)) out.children = n.children.map((c, i) => walkRich(c, visit, `${path}.${i}`))
  if (n.root) out.root = walkRich(n.root, visit, `${path}.root`)
  return out
}

/** Keys of a JSON spec (the mock-ups and diagrams) that hold settings, not words. */
const JSON_KEYS_KEEP = new Set(['layout', 'icon', 'tone', 'href', 'url', 'id', 'type', 'preset', 'state'])
function walkJson(v: unknown, visit: Visit, path: string, key = ''): unknown {
  if (typeof v === 'string') return v.trim() && !JSON_KEYS_KEEP.has(key) ? (visit(v, path) ?? v) : v
  if (Array.isArray(v)) return v.map((x, i) => walkJson(x, visit, `${path}[${i}]`, key))
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walkJson(x, visit, `${path}.${k}`, k)]))
  return v
}

/** Rows of a localized array or block list belong to one language: a copy for another language gets new rows. */
const fresh = (row: Record<string, unknown> | undefined, loc: boolean) => {
  if (!loc || !row || !stripIds) return row
  const { id: _drop, ...rest } = row
  return rest
}
let stripIds = false
/** Walk and strip localized row ids, for copying a document into another language. */
export function walkForCopy(fields: Field[], data: Record<string, unknown>, visit: Visit) {
  stripIds = true
  try {
    return walk(fields, data, visit)
  } finally {
    stripIds = false
  }
}

export function walk(fields: Field[], data: Record<string, unknown> | undefined, visit: Visit, inLoc = false, path = ''): Record<string, unknown> | undefined {
  if (!data || typeof data !== 'object') return data
  const out: Record<string, unknown> = { ...data }
  for (const f of fields) {
    const anyF = f as Field & { name?: string; localized?: boolean; fields?: Field[]; tabs?: Array<{ name?: string; fields: Field[] }>; blocks?: Array<{ slug: string; fields: Field[] }> }
    const loc = inLoc || Boolean(anyF.localized)
    if (f.type === 'tabs') {
      for (const tab of anyF.tabs ?? []) {
        if (tab.name) out[tab.name] = walk(tab.fields, out[tab.name] as Record<string, unknown>, visit, loc, `${path}${tab.name}.`)
        else Object.assign(out, walk(tab.fields, out, visit, loc, path))
      }
      continue
    }
    if (f.type === 'row' || f.type === 'collapsible') {
      Object.assign(out, walk(anyF.fields ?? [], out, visit, loc, path))
      continue
    }
    const name = anyF.name
    if (!name || !(name in out)) continue
    const v = out[name]
    const p = `${path}${name}`
    if (f.type === 'group') out[name] = walk(anyF.fields ?? [], v as Record<string, unknown>, visit, loc, `${p}.`)
    else if (f.type === 'array' && Array.isArray(v)) out[name] = v.map((row, i) => fresh(walk(anyF.fields ?? [], row, visit, loc, `${p}[${i}].`), loc))
    else if (f.type === 'blocks' && Array.isArray(v))
      out[name] = v.map((row: Record<string, unknown>, i) => {
        const b = anyF.blocks?.find((x) => x.slug === row.blockType)
        return fresh(b ? walk(b.fields, row, visit, loc, `${p}[${i}:${row.blockType}].`) : row, loc)
      })
    else if (loc && TEXT.has(f.type) && typeof v === 'string' && v.trim() && !SKIP_NAMES.has(name)) {
      const r = visit(v, p)
      if (r !== undefined) out[name] = r
    } else if (loc && f.type === 'richText' && v) out[name] = walkRich(v, visit, p)
    else if (loc && f.type === 'json' && v) out[name] = walkJson(v, visit, p)
  }
  return out
}

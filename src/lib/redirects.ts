export type RedirectRule = { from: string; to?: string | null; statusCode: '301' | '302' | '410' }

/** Normalises a request path the same way the Redirects collection stores `from`. */
export const normalise = (pathname: string): string => {
  let p = pathname
  try {
    p = decodeURI(pathname)
  } catch {
    /* keep raw */
  }
  return p.endsWith('/') ? p : `${p}/`
}

export const matchRedirect = (pathname: string, rules: RedirectRule[]): RedirectRule | undefined => {
  const key = normalise(pathname)
  return rules.find((r) => r.from === key)
}

const TTL_MS = 60_000
let cache: { at: number; rules: RedirectRule[] } | null = null

/**
 * Loads redirects from the CMS REST API with a 60 s in-memory cache so the
 * proxy adds no database round-trip to normal requests. Editors' changes take
 * effect within a minute without a deploy. Fails open: if the CMS is
 * unreachable, requests continue normally.
 */
export async function loadRedirects(origin: string, fetchImpl: typeof fetch = fetch): Promise<RedirectRule[]> {
  if (cache && Date.now() - cache.at < TTL_MS) return cache.rules
  try {
    const res = await fetchImpl(`${origin}/api/redirects?limit=0&pagination=false&depth=0`, { headers: { accept: 'application/json' } })
    if (!res.ok) return cache?.rules ?? []
    const json = (await res.json()) as { docs?: RedirectRule[] }
    cache = { at: Date.now(), rules: json.docs ?? [] }
    return cache.rules
  } catch {
    return cache?.rules ?? []
  }
}

export const __resetRedirectCache = () => {
  cache = null
}

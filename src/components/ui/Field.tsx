import { cloneElement, isValidElement, type ReactElement, type ReactNode } from 'react'

import { cx } from '@/lib/cx'

const control =
  'block w-full rounded-[var(--radius-hair)] border border-ink-soft bg-canvas px-4 py-3 text-body text-ink placeholder:text-ink-muted transition-colors duration-[var(--duration-quick)] hover:border-ink focus:border-ink focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 aria-[invalid=true]:border-[#9b3b2f]'

/**
 * Label, hint and error wiring for any form control. The control receives
 * id, aria-describedby and aria-invalid; errors are announced politely.
 */
export function Field({
  id,
  label,
  hint,
  error,
  required,
  requiredText = 'Required',
  optionalText = 'Optional',
  children,
}: {
  id: string
  label: ReactNode
  hint?: ReactNode
  error?: string
  required?: boolean
  requiredText?: string
  optionalText?: string
  children: ReactElement<Record<string, unknown>>
}) {
  const hintId = hint ? `${id}-hint` : undefined
  const errorId = error ? `${id}-error` : undefined
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="flex items-baseline justify-between gap-4 font-display text-small font-semibold text-ink">
        <span>{label}</span>
        <span className="label text-ink-muted">{required ? <span aria-hidden="true">{requiredText}</span> : optionalText}</span>
      </label>
      {hint && (
        <p id={hintId} className="text-small text-ink-muted">
          {hint}
        </p>
      )}
      {isValidElement(children)
        ? cloneElement(children, { id, 'aria-describedby': describedBy, 'aria-invalid': error ? true : undefined, required, 'aria-required': required || undefined })
        : children}
      <p id={errorId} aria-live="polite" className={cx('text-small text-[#9b3b2f]', !error && 'sr-only')}>
        {error}
      </p>
    </div>
  )
}

export const Input = (props: React.InputHTMLAttributes<HTMLInputElement>) => <input {...props} className={cx(control, 'min-h-12', props.className)} />
export const Textarea = (props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) => <textarea rows={5} {...props} className={cx(control, 'resize-y', props.className)} />
export const Select = (props: React.SelectHTMLAttributes<HTMLSelectElement>) => (
  <div className="relative">
    <select {...props} className={cx(control, 'min-h-12 appearance-none pe-12', props.className)} />
    <svg aria-hidden="true" viewBox="0 0 20 20" className="pointer-events-none absolute end-4 top-1/2 size-4 -translate-y-1/2" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M5 8l5 5 5-5" />
    </svg>
  </div>
)

export function Checkbox({ id, label, error, ...rest }: React.InputHTMLAttributes<HTMLInputElement> & { id: string; label: ReactNode; error?: string }) {
  return (
    <div>
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className="mt-0.5 size-6 shrink-0 cursor-pointer appearance-none rounded-[var(--radius-hair)] border border-ink-soft bg-canvas bg-center bg-no-repeat checked:border-ink checked:bg-ink checked:bg-[url(&quot;data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='none' stroke='%23F7F7F2' stroke-width='2'%3E%3Cpath d='M5 10.5l3.2 3L15 6.5'/%3E%3C/svg%3E&quot;)] aria-[invalid=true]:border-[#9b3b2f]"
          {...rest}
        />
        <label htmlFor={id} className="text-small text-ink">
          {label}
        </label>
      </div>
      <p id={`${id}-error`} aria-live="polite" className={cx('mt-2 text-small text-[#9b3b2f]', !error && 'sr-only')}>
        {error}
      </p>
    </div>
  )
}

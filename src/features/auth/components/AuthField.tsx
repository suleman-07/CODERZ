import type { InputHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/shared/lib/cn'

interface AuthFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  hint?: string
  trailing?: ReactNode
  error?: string
}

export function AuthField({
  label,
  hint,
  trailing,
  error,
  className,
  id,
  ...props
}: AuthFieldProps) {
  const fieldId = id ?? props.name

  return (
    <label className="auth-field" htmlFor={fieldId}>
      <span className="auth-field__head">
        <span className="auth-field__label">{label}</span>
        {trailing}
      </span>
      <input
        id={fieldId}
        className={cn('auth-input', error && 'is-invalid', className)}
        {...props}
      />
      {error ? <span className="auth-field__error">{error}</span> : null}
      {!error && hint ? <span className="auth-field__hint">{hint}</span> : null}
    </label>
  )
}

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
    <label className="block" htmlFor={fieldId}>
      <span className="mb-1.5 flex items-center justify-between gap-3">
        <span className="text-[13px] font-medium text-ink">{label}</span>
        {trailing}
      </span>
      <input
        id={fieldId}
        className={cn(
          'w-full rounded-[10px] border border-[#d0d5dd] bg-white px-[14px] py-2.5 font-[inherit] text-sm text-ink transition-[border-color,box-shadow] duration-150 placeholder:text-faint focus:border-brand focus:shadow-[0_0_0_3px_rgba(109,75,240,0.12)] focus:outline-none',
          error && 'border-[#f04438]',
          className,
        )}
        {...props}
      />
      {error ? (
        <span className="mt-1.5 block text-xs text-[#d92d20]">{error}</span>
      ) : null}
      {!error && hint ? (
        <span className="mt-1.5 block text-xs text-faint">{hint}</span>
      ) : null}
    </label>
  )
}

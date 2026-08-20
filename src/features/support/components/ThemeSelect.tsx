import { useEffect, useId, useRef, useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'
import { cn } from '@/shared/lib/cn'
import { settingsInput } from '@/features/settings/lib/tw'

interface ThemeSelectProps<T extends string> {
  value: T | ''
  options: readonly (readonly [T, string])[]
  onChange: (value: T) => void
  disabled?: boolean
  placeholder?: string
  'aria-label'?: string
}

export function ThemeSelect<T extends string>({
  value,
  options,
  onChange,
  disabled = false,
  placeholder = 'Select an option',
  'aria-label': ariaLabel,
}: ThemeSelectProps<T>) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const listId = useId()
  const selected = options.find(([id]) => id === value)
  const label = selected?.[1]

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        className={cn(
          settingsInput,
          'flex w-full items-center justify-between gap-2 text-left',
          open &&
            'border-[rgba(109,75,240,0.45)] shadow-[0_0_0_3px_var(--lavender-glow)]',
        )}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={ariaLabel}
        disabled={disabled}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className={cn('min-w-0 truncate', !label && 'text-faint')}>
          {label ?? placeholder}
        </span>
        <ChevronDown
          size={16}
          className={cn(
            'shrink-0 text-muted transition-transform duration-150',
            open && 'rotate-180 text-brand',
          )}
          aria-hidden
        />
      </button>

      {open ? (
        <ul
          id={listId}
          role="listbox"
          aria-label={ariaLabel}
          className="absolute z-20 mt-1.5 w-full overflow-hidden rounded-[11px] border border-line bg-white py-1 shadow-[0_12px_28px_rgba(16,24,40,0.12)] dark:border-line dark:bg-[#121a2b]"
        >
          {options.map(([id, optionLabel]) => {
            const isSelected = id === value
            return (
              <li key={id} role="presentation">
                <button
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  className={cn(
                    'flex w-full items-center justify-between gap-2 border-0 bg-transparent px-3 py-2 text-left text-[13.5px] text-ink',
                    isSelected
                      ? 'bg-lavender font-650 text-brand-dark'
                      : 'hover:bg-soft',
                  )}
                  onClick={() => {
                    onChange(id)
                    setOpen(false)
                  }}
                >
                  {optionLabel}
                  {isSelected ? (
                    <Check size={14} className="shrink-0 text-brand" aria-hidden />
                  ) : null}
                </button>
              </li>
            )
          })}
        </ul>
      ) : null}
    </div>
  )
}

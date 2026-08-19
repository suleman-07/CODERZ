import { cn } from '@/shared/lib/cn'

interface SettingsToggleProps {
  checked: boolean
  onChange: (next: boolean) => void
  label: string
}

export function SettingsToggle({ checked, onChange, label }: SettingsToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      className={cn(
        'h-[26px] w-11 shrink-0 cursor-pointer rounded-full border-0 bg-[#d0d5dd] p-0.5 transition-colors duration-150',
        checked && 'bg-brand',
      )}
      onClick={() => onChange(!checked)}
    >
      <span
        className={cn(
          'block size-[22px] rounded-full bg-white shadow-[0_1px_2px_rgba(16,24,40,0.18)] transition-transform duration-150',
          checked && 'translate-x-[18px]',
        )}
      />
    </button>
  )
}

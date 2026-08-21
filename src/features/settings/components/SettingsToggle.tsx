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
      className={cn('settings-toggle', checked && 'is-on')}
      onClick={() => onChange(!checked)}
    >
      <span className="settings-toggle__thumb" />
    </button>
  )
}

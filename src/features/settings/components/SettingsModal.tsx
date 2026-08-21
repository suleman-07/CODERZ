import type { ReactNode } from 'react'
import { X } from 'lucide-react'

interface SettingsModalProps {
  title: string
  description?: string
  onClose: () => void
  children: ReactNode
  footer?: ReactNode
}

export function SettingsModal({
  title,
  description,
  onClose,
  children,
  footer,
}: SettingsModalProps) {
  return (
    <div className="settings-modal" role="dialog" aria-modal="true" aria-label={title}>
      <button
        type="button"
        className="settings-modal__backdrop"
        onClick={onClose}
        aria-label="Close dialog"
      />
      <div className="settings-modal__panel">
        <header className="settings-modal__header">
          <div>
            <h3>{title}</h3>
            {description ? <p>{description}</p> : null}
          </div>
          <button
            type="button"
            className="settings-modal__close"
            onClick={onClose}
            aria-label="Close"
          >
            <X size={16} />
          </button>
        </header>
        <div className="settings-modal__body">{children}</div>
        {footer ? <footer className="settings-modal__footer">{footer}</footer> : null}
      </div>
    </div>
  )
}

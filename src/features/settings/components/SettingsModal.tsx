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
    <div
      className="fixed inset-0 z-[80] grid place-items-center p-5"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <button
        type="button"
        className="absolute inset-0 cursor-pointer border-0 bg-[rgba(16,24,40,0.42)]"
        onClick={onClose}
        aria-label="Close dialog"
      />
      <div className="relative w-[min(440px,100%)] overflow-hidden rounded-[18px] border border-line bg-white shadow-[0_24px_60px_rgba(16,24,40,0.18)] dark:border-line dark:bg-[#121a2b] dark:text-ink">
        <header className="flex items-start justify-between gap-3 px-[18px] pt-[18px]">
          <div>
            <h3 className="text-[17px] tracking-[-0.02em] text-ink">{title}</h3>
            {description ? (
              <p className="mt-1 text-[13px] leading-[1.45] text-muted">{description}</p>
            ) : null}
          </div>
          <button
            type="button"
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-[8px] border border-line bg-white p-0 text-muted hover:bg-lavender hover:text-brand-dark dark:border-line dark:bg-[#121a2b] dark:text-ink"
            onClick={onClose}
            aria-label="Close"
          >
            <X size={16} />
          </button>
        </header>
        <div className="grid gap-3 px-[18px] py-4">{children}</div>
        {footer ? (
          <footer className="flex justify-end gap-2 px-[18px] pb-[18px]">{footer}</footer>
        ) : null}
      </div>
    </div>
  )
}

import { LifeBuoy, RefreshCw } from 'lucide-react'
import { cn } from '@/shared/lib/cn'

interface SupportStateProps {
  title: string
  description: string
  actionLabel?: string
  onAction?: () => void
  variant?: 'empty' | 'error' | 'loading'
}

export function SupportState({
  title,
  description,
  actionLabel,
  onAction,
  variant = 'empty',
}: SupportStateProps) {
  return (
    <div
      className={cn('support-state', variant === 'error' && 'is-error')}
      role={variant === 'error' ? 'alert' : 'status'}
    >
      {variant === 'loading' ? (
        <span className="support-state__spinner" aria-hidden="true" />
      ) : (
        <LifeBuoy size={22} aria-hidden="true" />
      )}
      <h3>{title}</h3>
      <p>{description}</p>
      {actionLabel && onAction ? (
        <button type="button" className="settings-btn settings-btn--ghost" onClick={onAction}>
          {variant === 'error' ? <RefreshCw size={14} aria-hidden="true" /> : null}
          {actionLabel}
        </button>
      ) : null}
    </div>
  )
}

export function TicketTableSkeleton() {
  return (
    <div
      className="project-table-wrap support-skeleton"
      aria-busy="true"
      aria-label="Loading tickets"
    >
      <div className="support-skeleton__head" />
      {Array.from({ length: 5 }, (_, index) => (
        <div key={index} className="support-skeleton__row" />
      ))}
    </div>
  )
}

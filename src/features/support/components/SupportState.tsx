import { LifeBuoy, RefreshCw } from 'lucide-react'
import { cn } from '@/shared/lib/cn'
import { settingsBtnGhost } from '@/features/settings/lib/tw'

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
      className={cn(
        'grid justify-items-center gap-2 rounded-[18px] border border-dashed border-line bg-[rgba(255,255,255,0.6)] px-5 py-12 text-center dark:border-line dark:bg-[#121a2b] [&_svg]:text-brand',
        variant === 'error' && '[&_svg]:text-[#d92d20]',
      )}
      role={variant === 'error' ? 'alert' : 'status'}
    >
      {variant === 'loading' ? (
        <span
          className="size-[22px] animate-[support-spin_0.7s_linear_infinite] rounded-full border-2 border-lavender border-t-brand text-brand"
          aria-hidden="true"
        />
      ) : (
        <LifeBuoy size={22} aria-hidden="true" />
      )}
      <h3 className="text-base text-ink">{title}</h3>
      <p className="max-w-[42ch] text-[13.5px] leading-[1.5] text-muted">{description}</p>
      {actionLabel && onAction ? (
        <button type="button" className={settingsBtnGhost} onClick={onAction}>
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
      className="overflow-x-auto rounded-[16px] border border-line bg-white py-2 pb-1 dark:border-line dark:bg-[#121a2b]"
      aria-busy="true"
      aria-label="Loading tickets"
    >
      <div className="mx-3 mb-2 h-9 rounded-[10px] bg-[linear-gradient(90deg,#f2f4f7_0%,#eef0f5_40%,#f2f4f7_80%)] bg-[length:200%_100%] opacity-70 animate-[support-shimmer_1.2s_ease-in-out_infinite] dark:bg-[linear-gradient(90deg,#121a2b_0%,#1a2438_40%,#121a2b_80%)] dark:bg-[length:200%_100%]" />
      {Array.from({ length: 5 }, (_, index) => (
        <div
          key={index}
          className="mx-3 mb-2 h-11 rounded-[10px] bg-[linear-gradient(90deg,#f2f4f7_0%,#eef0f5_40%,#f2f4f7_80%)] bg-[length:200%_100%] animate-[support-shimmer_1.2s_ease-in-out_infinite] dark:bg-[linear-gradient(90deg,#121a2b_0%,#1a2438_40%,#121a2b_80%)] dark:bg-[length:200%_100%]"
        />
      ))}
    </div>
  )
}

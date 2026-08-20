import { cn } from '@/shared/lib/cn'

interface TicketIdProps {
  id: string
  className?: string
  hasNewMessage?: boolean
}

export function TicketId({ id, className, hasNewMessage }: TicketIdProps) {
  const match = id.match(/^(.*?)(\d+)$/)
  const prefix = (match?.[1] ?? id).replace(/-$/, '')
  const number = match?.[2] ?? ''

  return (
    <span className="relative inline-flex pr-1">
      <span
        className={cn(
          'inline-flex h-[26px] items-center gap-1.5 whitespace-nowrap rounded-[8px] border border-[rgba(109,75,240,0.14)] bg-[rgba(109,75,240,0.07)] px-2 pl-[3px] text-brand-dark transition-[background,border-color,transform] duration-150 group-hover:border-[rgba(109,75,240,0.26)] group-hover:bg-[rgba(109,75,240,0.12)] group-hover:-translate-y-px dark:border-[rgba(109,75,240,0.28)] dark:bg-[rgba(109,75,240,0.16)]',
          className,
        )}
      >
        <span
          className="inline-flex size-4 items-center justify-center rounded-[5px] bg-[rgba(109,75,240,0.16)] text-10 font-bold leading-none text-brand dark:bg-[rgba(109,75,240,0.28)] dark:text-[#c4b5fd]"
          aria-hidden="true"
        >
          #
        </span>
        <span className="inline-flex items-baseline gap-1 text-[11.5px] tracking-[0.02em]">
          <span className="font-semibold text-brand opacity-70">{prefix}</span>
          {number ? (
            <span className="font-bold tabular-nums text-brand-dark">{number}</span>
          ) : null}
        </span>
      </span>
      {hasNewMessage ? (
        <span className="absolute -top-1.5 -right-0.5 z-[1] inline-flex h-[15px] items-center rounded-full bg-brand-grad bg-origin-border px-[6px] text-[8.5px] font-bold tracking-[0.02em] text-white uppercase shadow-[0_1px_3px_rgba(109,75,240,0.35)] ring-2 ring-white transition-transform duration-150 group-hover:scale-105 dark:ring-[#121a2b]">
          New
        </span>
      ) : null}
    </span>
  )
}

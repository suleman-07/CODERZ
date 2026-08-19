import { cn } from '@/shared/lib/cn'

interface TicketIdProps {
  id: string
  className?: string
}

export function TicketId({ id, className }: TicketIdProps) {
  const match = id.match(/^(.*?)(\d+)$/)
  const prefix = (match?.[1] ?? id).replace(/-$/, '')
  const number = match?.[2] ?? ''

  return (
    <span
      className={cn(
        'inline-flex h-[26px] items-center gap-1.5 whitespace-nowrap rounded-[8px] border border-[rgba(109,75,240,0.14)] bg-[rgba(109,75,240,0.07)] px-2 pl-[3px] text-brand-dark transition-[background,border-color] duration-150 group-hover:border-[rgba(109,75,240,0.26)] group-hover:bg-[rgba(109,75,240,0.12)] dark:border-[rgba(109,75,240,0.28)] dark:bg-[rgba(109,75,240,0.16)]',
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
  )
}

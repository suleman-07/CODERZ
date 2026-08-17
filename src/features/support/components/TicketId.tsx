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
    <span className={cn('support-id', className)}>
      <span className="support-id__mark" aria-hidden="true">
        #
      </span>
      <span className="support-id__text">
        <span className="support-id__prefix">{prefix}</span>
        {number ? <span className="support-id__num">{number}</span> : null}
      </span>
    </span>
  )
}

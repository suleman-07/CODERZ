import {
  CATEGORY_LABELS,
  PRIORITY_LABELS,
  STATUS_LABELS,
} from '@/features/support/constants/tickets'
import type {
  TicketCategory,
  TicketPriority,
  TicketStatus,
} from '@/features/support/types'
import { cn } from '@/shared/lib/cn'

type TicketBadgeProps =
  | { kind: 'status'; value: TicketStatus }
  | { kind: 'priority'; value: TicketPriority }
  | { kind: 'category'; value: TicketCategory }

function labelFor(props: TicketBadgeProps) {
  if (props.kind === 'status') return STATUS_LABELS[props.value]
  if (props.kind === 'priority') return PRIORITY_LABELS[props.value]
  return CATEGORY_LABELS[props.value]
}

export function TicketBadge(props: TicketBadgeProps) {
  const showDot = props.kind === 'status' || props.kind === 'priority'

  return (
    <span className={cn('support-badge', `support-badge--${props.kind}-${props.value}`)}>
      {showDot ? <span className="support-badge__dot" aria-hidden="true" /> : null}
      {labelFor(props)}
    </span>
  )
}

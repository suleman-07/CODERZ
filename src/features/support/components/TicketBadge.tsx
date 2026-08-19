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

const TONE: Record<string, string> = {
  'status-open': 'bg-[#f4faf6] border-[#dceee3] text-[#3f6b54]',
  'status-in_progress': 'bg-[#f7f5fd] border-[#e4ddf8] text-[#5b4db0]',
  'status-waiting': 'bg-[#fbf8f2] border-[#efe4cf] text-[#8a6a32]',
  'status-resolved': 'bg-[#f4faf6] border-[#dceee3] text-[#3f6b54]',
  'status-closed': 'bg-[#f8f9fc] border-[#eaecf0] text-[#5d6b7c]',
  'priority-low': 'bg-[#f8f9fc] border-[#eaecf0] text-[#5d6b7c]',
  'priority-medium': 'bg-[#f7f5fd] border-[#e4ddf8] text-[#5b4db0]',
  'priority-high': 'bg-[#fbf8f2] border-[#efe4cf] text-[#8a6a32]',
  'priority-urgent': 'bg-[#fbf6f5] border-[#f0ddda] text-[#a14a43]',
  'category-account': 'bg-[#f8f9fc] border-[#eaecf0] text-[#5d6b7c]',
  'category-billing': 'bg-[#f8f9fc] border-[#eaecf0] text-[#5d6b7c]',
  'category-technical': 'bg-[#f8f9fc] border-[#eaecf0] text-[#5d6b7c]',
  'category-feature': 'bg-[#f8f9fc] border-[#eaecf0] text-[#5d6b7c]',
  'category-other': 'bg-[#f8f9fc] border-[#eaecf0] text-[#5d6b7c]',
}

export function TicketBadge(props: TicketBadgeProps) {
  const showDot = props.kind === 'status' || props.kind === 'priority'

  return (
    <span
      className={cn(
        'inline-flex h-[22px] items-center gap-1.5 whitespace-nowrap rounded-full border border-[#eaecf0] bg-[#f8f9fc] px-2 text-[11px] font-semibold text-[#5d6b7c] dark:border-line dark:bg-[#1a2438] dark:text-body',
        TONE[`${props.kind}-${props.value}`],
      )}
    >
      {showDot ? (
        <span className="size-1.5 shrink-0 rounded-full bg-current" aria-hidden="true" />
      ) : null}
      {labelFor(props)}
    </span>
  )
}

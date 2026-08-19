import { useNavigate } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { TicketBadge } from '@/features/support/components/TicketBadge'
import { TicketId } from '@/features/support/components/TicketId'
import { formatTicketDate } from '@/features/support/lib/format'
import type { SupportTicket } from '@/features/support/types'

interface TicketTableProps {
  tickets: SupportTicket[]
}

export function TicketTable({ tickets }: TicketTableProps) {
  const navigate = useNavigate()

  const openTicket = (id: string) => {
    navigate(`/app/support/${id}`)
  }

  return (
    <div className="overflow-x-auto rounded-[16px] border border-line bg-white shadow-[0_1px_2px_rgba(16,24,40,0.03)] dark:border-line dark:bg-[#121a2b]">
      <table className="w-full border-collapse text-[13px]">
        <thead>
          <tr>
            <th
              scope="col"
              className="whitespace-nowrap border-b border-line bg-[#fbfafd] px-[14px] py-[13px] text-left align-middle text-[11px] font-semibold uppercase tracking-[0.04em] text-muted dark:border-line dark:bg-[#121a2b]"
            >
              Ticket ID
            </th>
            <th
              scope="col"
              className="whitespace-nowrap border-b border-line bg-[#fbfafd] px-[14px] py-[13px] text-left align-middle text-[11px] font-semibold uppercase tracking-[0.04em] text-muted dark:border-line dark:bg-[#121a2b]"
            >
              Subject
            </th>
            <th
              scope="col"
              className="whitespace-nowrap border-b border-line bg-[#fbfafd] px-[14px] py-[13px] text-left align-middle text-[11px] font-semibold uppercase tracking-[0.04em] text-muted dark:border-line dark:bg-[#121a2b]"
            >
              Category
            </th>
            <th
              scope="col"
              className="whitespace-nowrap border-b border-line bg-[#fbfafd] px-[14px] py-[13px] text-left align-middle text-[11px] font-semibold uppercase tracking-[0.04em] text-muted dark:border-line dark:bg-[#121a2b]"
            >
              Priority
            </th>
            <th
              scope="col"
              className="whitespace-nowrap border-b border-line bg-[#fbfafd] px-[14px] py-[13px] text-left align-middle text-[11px] font-semibold uppercase tracking-[0.04em] text-muted dark:border-line dark:bg-[#121a2b]"
            >
              Status
            </th>
            <th
              scope="col"
              className="whitespace-nowrap border-b border-line bg-[#fbfafd] px-[14px] py-[13px] text-left align-middle text-[11px] font-semibold uppercase tracking-[0.04em] text-muted dark:border-line dark:bg-[#121a2b]"
            >
              Created
            </th>
            <th
              scope="col"
              className="whitespace-nowrap border-b border-line bg-[#fbfafd] px-[14px] py-[13px] text-left align-middle text-[11px] font-semibold uppercase tracking-[0.04em] text-muted dark:border-line dark:bg-[#121a2b]"
            >
              Last updated
            </th>
            <th
              scope="col"
              className="w-9 whitespace-nowrap border-b border-line bg-[#fbfafd] py-[13px] pr-[14px] pl-0 text-right align-middle text-[11px] font-semibold uppercase tracking-[0.04em] text-muted dark:border-line dark:bg-[#121a2b]"
            >
              <span className="sr-only">Open</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {tickets.map((ticket) => (
            <tr
              key={ticket.id}
              className="group cursor-pointer focus:outline-none last:[&>td]:border-b-0 hover:[&>td]:bg-[rgba(244,241,255,0.72)] focus-visible:[&>td]:bg-[rgba(244,241,255,0.9)] focus-visible:[&>td:first-child]:shadow-[inset_3px_0_0_#6d4bf0] dark:hover:[&>td]:bg-[rgba(109,75,240,0.12)] dark:focus-visible:[&>td]:bg-[rgba(109,75,240,0.12)]"
              tabIndex={0}
              role="link"
              aria-label={`Open ticket ${ticket.id}: ${ticket.subject}`}
              onClick={() => openTicket(ticket.id)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  openTicket(ticket.id)
                }
              }}
            >
              <td className="border-b border-line px-[14px] py-[13px] text-left align-middle text-muted">
                <TicketId id={ticket.id} />
              </td>
              <td className="border-b border-line px-[14px] py-[13px] text-left align-middle text-muted">
                <span className="line-clamp-1 max-w-[38ch] text-[13.5px] font-medium leading-[1.4] tracking-[-0.01em] text-body">
                  {ticket.subject}
                </span>
              </td>
              <td className="border-b border-line px-[14px] py-[13px] text-left align-middle text-muted">
                <TicketBadge kind="category" value={ticket.category} />
              </td>
              <td className="border-b border-line px-[14px] py-[13px] text-left align-middle text-muted">
                <TicketBadge kind="priority" value={ticket.priority} />
              </td>
              <td className="border-b border-line px-[14px] py-[13px] text-left align-middle text-muted">
                <TicketBadge kind="status" value={ticket.status} />
              </td>
              <td className="border-b border-line px-[14px] py-[13px] text-left align-middle text-muted">
                <span className="whitespace-nowrap text-[12.5px] tabular-nums text-muted">
                  {formatTicketDate(ticket.createdAt)}
                </span>
              </td>
              <td className="border-b border-line px-[14px] py-[13px] text-left align-middle text-muted">
                <span className="whitespace-nowrap text-[12.5px] tabular-nums text-muted">
                  {formatTicketDate(ticket.updatedAt)}
                </span>
              </td>
              <td className="w-9 border-b border-line py-[13px] pr-[14px] pl-0 text-right align-middle text-muted">
                <ChevronRight
                  size={16}
                  className="text-faint opacity-50 transition-[opacity,color,transform] duration-150 group-hover:translate-x-0.5 group-hover:text-brand group-hover:opacity-100 group-focus-visible:translate-x-0.5 group-focus-visible:text-brand group-focus-visible:opacity-100"
                  aria-hidden="true"
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

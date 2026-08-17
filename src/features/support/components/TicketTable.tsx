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
    <div className="project-table-wrap support-table-wrap">
      <table className="project-table support-table">
        <thead>
          <tr>
            <th scope="col">Ticket ID</th>
            <th scope="col">Subject</th>
            <th scope="col">Category</th>
            <th scope="col">Priority</th>
            <th scope="col">Status</th>
            <th scope="col">Created</th>
            <th scope="col">Last updated</th>
            <th scope="col" className="support-table__hint-col">
              <span className="sr-only">Open</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {tickets.map((ticket) => (
            <tr
              key={ticket.id}
              className="support-table__row"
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
              <td>
                <TicketId id={ticket.id} />
              </td>
              <td>
                <span className="support-table__subject">{ticket.subject}</span>
              </td>
              <td>
                <TicketBadge kind="category" value={ticket.category} />
              </td>
              <td>
                <TicketBadge kind="priority" value={ticket.priority} />
              </td>
              <td>
                <TicketBadge kind="status" value={ticket.status} />
              </td>
              <td>
                <span className="support-table__date">
                  {formatTicketDate(ticket.createdAt)}
                </span>
              </td>
              <td>
                <span className="support-table__date">
                  {formatTicketDate(ticket.updatedAt)}
                </span>
              </td>
              <td className="support-table__hint-col">
                <ChevronRight
                  size={16}
                  className="support-table__chevron"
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

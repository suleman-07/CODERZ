import { Link, useNavigate } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { SupportState, TicketTableSkeleton } from '@/features/support/components/SupportState'
import { TicketTable } from '@/features/support/components/TicketTable'
import { useSupport } from '@/features/support/hooks/useSupport'

export function SupportPage() {
  const navigate = useNavigate()
  const { tickets, status, error, reload } = useSupport()

  return (
    <div className="support-page">
      <header className="support-page__header">
        <div>
          <p className="support-page__eyebrow">Help</p>
          <h1>Help & Support</h1>
          <p className="support-page__lead">
            Manage your support tickets and get help from the Flokana team.
          </p>
        </div>
        <Link to="/app/support/new" className="projects-page__new">
          <Plus size={16} aria-hidden="true" />
          Create Support Ticket
        </Link>
      </header>

      {status === 'loading' ? <TicketTableSkeleton /> : null}

      {status === 'error' ? (
        <SupportState
          variant="error"
          title="Could not load tickets"
          description={error || 'Something went wrong while loading your tickets.'}
          actionLabel="Try again"
          onAction={reload}
        />
      ) : null}

      {status === 'ready' && tickets.length === 0 ? (
        <SupportState
          title="No tickets yet"
          description="Create a support ticket and our team will follow up in this workspace."
          actionLabel="Create Support Ticket"
          onAction={() => navigate('/app/support/new')}
        />
      ) : null}

      {status === 'ready' && tickets.length > 0 ? (
        <TicketTable tickets={tickets} />
      ) : null}
    </div>
  )
}

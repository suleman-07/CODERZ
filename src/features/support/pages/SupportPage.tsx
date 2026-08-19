import { Link, useNavigate } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { SupportState, TicketTableSkeleton } from '@/features/support/components/SupportState'
import { TicketTable } from '@/features/support/components/TicketTable'
import { useSupport } from '@/features/support/hooks/useSupport'
import {
  pageEyebrow,
  pageHeader,
  pageLead,
  pageTitle,
  supportPage,
} from '@/features/settings/lib/tw'

export function SupportPage() {
  const navigate = useNavigate()
  const { tickets, status, error, reload } = useSupport()

  return (
    <div className={supportPage}>
      <header className={pageHeader}>
        <div>
          <p className={pageEyebrow}>Help</p>
          <h1 className={pageTitle}>Help & Support</h1>
          <p className={pageLead}>
            Manage your support tickets and get help from the Flokana team.
          </p>
        </div>
        <Link
          to="/app/support/new"
          className="inline-flex h-[38px] items-center gap-1.5 rounded-[10px] bg-ink px-[14px] text-[13.5px] font-650 text-white no-underline transition-opacity duration-150 hover:opacity-[0.88]"
        >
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

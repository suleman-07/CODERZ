import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Plus, Search, X } from 'lucide-react'
import { SupportState, TicketTableSkeleton } from '@/features/support/components/SupportState'
import { TicketTable } from '@/features/support/components/TicketTable'
import { useSupport } from '@/features/support/hooks/useSupport'
import {
  CATEGORY_LABELS,
  STATUS_LABELS,
} from '@/features/support/constants/tickets'
import type { TicketStatus } from '@/features/support/types'
import { cn } from '@/shared/lib/cn'
import {
  pageEyebrow,
  pageHeader,
  pageLead,
  pageTitle,
  settingsBtnPrimary,
  supportPage,
} from '@/features/settings/lib/tw'

const PAGE_SIZE = 5

const STATUS_FILTERS: { id: 'all' | TicketStatus; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'open', label: 'Open' },
  { id: 'in_progress', label: 'In progress' },
  { id: 'waiting', label: 'Waiting' },
  { id: 'resolved', label: 'Resolved' },
  { id: 'closed', label: 'Closed' },
]

export function SupportPage() {
  const navigate = useNavigate()
  const { tickets, status, error, reload } = useSupport()
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | TicketStatus>('all')
  const [page, setPage] = useState(1)

  const filteredTickets = useMemo(() => {
    const q = query.trim().toLowerCase()
    return tickets.filter((ticket) => {
      const matchesStatus =
        statusFilter === 'all' || ticket.status === statusFilter
      const matchesQuery =
        !q ||
        ticket.id.toLowerCase().includes(q) ||
        ticket.subject.toLowerCase().includes(q) ||
        CATEGORY_LABELS[ticket.category].toLowerCase().includes(q) ||
        STATUS_LABELS[ticket.status].toLowerCase().includes(q)
      return matchesStatus && matchesQuery
    })
  }, [query, statusFilter, tickets])

  const totalPages = Math.max(1, Math.ceil(filteredTickets.length / PAGE_SIZE))

  useEffect(() => {
    setPage(1)
  }, [query, statusFilter])

  useEffect(() => {
    if (page > totalPages) setPage(totalPages)
  }, [page, totalPages])

  const pagedTickets = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE
    return filteredTickets.slice(start, start + PAGE_SIZE)
  }, [filteredTickets, page])

  const rangeStart =
    filteredTickets.length === 0 ? 0 : (page - 1) * PAGE_SIZE + 1
  const rangeEnd = Math.min(page * PAGE_SIZE, filteredTickets.length)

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
          className={`${settingsBtnPrimary} h-[38px] px-[14px] no-underline`}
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
        <>
          <div className="mb-4 flex flex-col gap-3">
            <label className="relative block">
              <span className="sr-only">Search tickets</span>
              <Search
                size={16}
                className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-faint"
                aria-hidden
              />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by ticket ID, subject, or category…"
                className="h-[46px] w-full rounded-[14px] border border-line bg-white py-2.5 pr-11 pl-11 text-[14px] text-ink shadow-[0_1px_2px_rgba(16,24,40,0.04)] outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-faint focus:border-[rgba(109,75,240,0.45)] focus:shadow-[0_0_0_4px_var(--lavender-glow)] dark:border-line dark:bg-[#121a2b]"
              />
              {query ? (
                <button
                  type="button"
                  className="absolute top-1/2 right-2.5 grid size-8 -translate-y-1/2 place-items-center rounded-[8px] border-0 bg-transparent text-muted hover:bg-lavender hover:text-brand"
                  aria-label="Clear search"
                  onClick={() => setQuery('')}
                >
                  <X size={14} aria-hidden />
                </button>
              ) : null}
            </label>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div
                className="flex flex-wrap gap-1.5"
                role="group"
                aria-label="Filter by status"
              >
                {STATUS_FILTERS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={statusFilter === item.id}
                    className={cn(
                      'h-[32px] rounded-full border px-3 text-[12.5px] font-650 transition-[background,border-color,color] duration-150',
                      statusFilter === item.id
                        ? 'border-transparent bg-brand-grad text-white'
                        : 'border-line bg-white text-muted hover:border-[rgba(109,75,240,0.28)] hover:bg-lavender hover:text-brand-dark dark:bg-[#121a2b]',
                    )}
                    onClick={() => setStatusFilter(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <p className="text-[12.5px] text-muted">
                {filteredTickets.length} of {tickets.length} ticket
                {tickets.length === 1 ? '' : 's'}
              </p>
            </div>
          </div>

          {filteredTickets.length === 0 ? (
            <SupportState
              title="No matching tickets"
              description="Try a different search or status filter."
              actionLabel="Clear filters"
              onAction={() => {
                setQuery('')
                setStatusFilter('all')
              }}
            />
          ) : (
            <>
              <TicketTable tickets={pagedTickets} />
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <p className="text-[12.5px] text-muted">
                  Showing {rangeStart}–{rangeEnd} of {filteredTickets.length}
                </p>
                <nav
                  className="flex items-center gap-1.5"
                  aria-label="Ticket pages"
                >
                  <button
                    type="button"
                    className="grid size-8 place-items-center rounded-[10px] border border-line bg-white text-muted disabled:cursor-not-allowed disabled:opacity-40 hover:enabled:border-[rgba(109,75,240,0.28)] hover:enabled:bg-lavender hover:enabled:text-brand dark:bg-[#121a2b]"
                    disabled={page <= 1}
                    aria-label="Previous page"
                    onClick={() => setPage((current) => Math.max(1, current - 1))}
                  >
                    <ChevronLeft size={16} aria-hidden />
                  </button>
                  {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                    (pageNumber) => (
                      <button
                        key={pageNumber}
                        type="button"
                        aria-current={page === pageNumber ? 'page' : undefined}
                        className={cn(
                          'grid size-8 place-items-center rounded-[10px] border text-[13px] font-650 transition-[background,border-color,color] duration-150',
                          page === pageNumber
                            ? 'border-transparent bg-brand-grad text-white'
                            : 'border-line bg-white text-muted hover:border-[rgba(109,75,240,0.28)] hover:bg-lavender hover:text-brand-dark dark:bg-[#121a2b]',
                        )}
                        onClick={() => setPage(pageNumber)}
                      >
                        {pageNumber}
                      </button>
                    ),
                  )}
                  <button
                    type="button"
                    className="grid size-8 place-items-center rounded-[10px] border border-line bg-white text-muted disabled:cursor-not-allowed disabled:opacity-40 hover:enabled:border-[rgba(109,75,240,0.28)] hover:enabled:bg-lavender hover:enabled:text-brand dark:bg-[#121a2b]"
                    disabled={page >= totalPages}
                    aria-label="Next page"
                    onClick={() =>
                      setPage((current) => Math.min(totalPages, current + 1))
                    }
                  >
                    <ChevronRight size={16} aria-hidden />
                  </button>
                </nav>
              </div>
            </>
          )}
        </>
      ) : null}
    </div>
  )
}

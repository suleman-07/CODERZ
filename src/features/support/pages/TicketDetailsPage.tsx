import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  Calendar,
  CircleDot,
  Clock3,
  Sparkles,
  Tag,
} from 'lucide-react'
import { TicketBadge } from '@/features/support/components/TicketBadge'
import { TicketThread } from '@/features/support/components/TicketThread'
import { SupportState } from '@/features/support/components/SupportState'
import { useSupport } from '@/features/support/hooks/useSupport'
import { useSettings } from '@/features/settings/hooks/useSettings'
import { formatTicketDate, displayTicketStatus, hasSupportReply, isTicketClosed } from '@/features/support/lib/format'
import {
  pageEyebrow,
  pageHeader,
  pageLead,
  pageTitle,
  settingsBannerError,
  settingsBtnGhost,
  settingsPanel,
  settingsPanelDesc,
  settingsPanelIntro,
  settingsPanelTitle,
  supportPage,
} from '@/features/settings/lib/tw'
import type { SupportTicket } from '@/features/support/types'

function MetaRow({
  icon,
  label,
  children,
}: {
  icon: ReactNode
  label: string
  children: ReactNode
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="inline-flex min-w-0 items-center gap-2.5 text-[12.5px] text-muted">
        <span className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-lavender text-brand">
          {icon}
        </span>
        {label}
      </span>
      <span className="min-w-0 text-right">{children}</span>
    </div>
  )
}

function TicketInfoCard({ ticket }: { ticket: SupportTicket }) {
  return (
    <aside
      className="flex min-h-full w-full max-900:min-h-0"
      aria-label="Ticket information"
    >
      <div className="flex h-full min-h-full w-full flex-col overflow-hidden rounded-[20px] border border-[rgba(109,75,240,0.14)] bg-white shadow-[0_18px_40px_-24px_rgba(109,75,240,0.45)] dark:border-[rgba(109,75,240,0.28)] dark:bg-[#121a2b]">
        <div className="relative shrink-0 overflow-hidden bg-brand-grad px-[18px] py-5 text-white">
          <span
            className="pointer-events-none absolute -top-8 -right-6 size-24 rounded-full bg-white/20"
            aria-hidden
          />
          <span
            className="pointer-events-none absolute -bottom-10 left-8 size-20 rounded-full bg-white/10"
            aria-hidden
          />
          <p className="relative mb-2 inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.08em] uppercase text-white/80">
            <Sparkles size={12} aria-hidden />
            Ticket details
          </p>
          <p className="relative text-[20px] font-bold tracking-[-0.03em]">
            {ticket.id}
          </p>
        </div>

        <div className="flex flex-1 flex-col gap-4 px-[18px] py-4">
          <MetaRow icon={<CircleDot size={14} aria-hidden />} label="Status">
            <TicketBadge kind="status" value={displayTicketStatus(ticket.status)} />
          </MetaRow>
          <MetaRow icon={<Tag size={14} aria-hidden />} label="Category">
            <TicketBadge kind="category" value={ticket.category} />
          </MetaRow>
          <div className="h-px bg-line" />
          <MetaRow icon={<Calendar size={14} aria-hidden />} label="Created">
            <strong className="block text-[12.5px] font-650 leading-snug text-ink">
              {formatTicketDate(ticket.createdAt)}
            </strong>
          </MetaRow>
          <MetaRow icon={<Clock3 size={14} aria-hidden />} label="Updated">
            <strong className="block text-[12.5px] font-650 leading-snug text-ink">
              {formatTicketDate(ticket.updatedAt)}
            </strong>
          </MetaRow>

          <div className="mt-auto rounded-[14px] bg-[linear-gradient(180deg,#f7f4ff_0%,#fafbfd_100%)] px-3.5 py-3.5 dark:bg-[rgba(109,75,240,0.12)]">
            <p className="text-[12.5px] leading-[1.5] text-muted">
              {isTicketClosed(ticket.status)
                ? ticket.status === 'resolved'
                  ? 'This ticket was marked as resolved. Reopen by creating a new support request if you need more help.'
                  : 'This ticket is closed. Create a new ticket if you need further assistance.'
                : 'We typically reply within one business day. Mark the ticket resolved once your issue is fixed.'}
            </p>
          </div>
        </div>
      </div>
    </aside>
  )
}

export function TicketDetailsPage() {
  const { ticketId = '' } = useParams()
  const navigate = useNavigate()
  const { settings } = useSettings()
  const { tickets, status, error, reload, addReply, markViewed, closeTicket } = useSupport()
  const [sending, setSending] = useState(false)
  const [resolving, setResolving] = useState(false)
  const [replyError, setReplyError] = useState('')

  const ticket = useMemo(
    () => tickets.find((item) => item.id === ticketId),
    [tickets, ticketId],
  )

  useEffect(() => {
    if (status === 'ready' && ticket) markViewed(ticket.id)
  }, [markViewed, status, ticket])

  const handleResolve = (resolution: 'resolved' | 'closed') => {
    if (!ticket) return
    setResolving(true)
    setReplyError('')

    window.setTimeout(() => {
      try {
        closeTicket(ticket.id, resolution)
      } catch (err) {
        setReplyError(
          err instanceof Error ? err.message : 'Could not update this ticket.',
        )
      } finally {
        setResolving(false)
      }
    }, 180)
  }

  const handleSend = (body: string) => {
    if (!ticket) return
    setSending(true)
    setReplyError('')

    window.setTimeout(() => {
      try {
        addReply(ticket.id, body, settings.profile.name)
      } catch (err) {
        setReplyError(
          err instanceof Error ? err.message : 'Could not send that reply.',
        )
      } finally {
        setSending(false)
      }
    }, 220)
  }

  return (
    <div className={supportPage}>
      <header className={pageHeader}>
        <div>
          <p className={pageEyebrow}>Help</p>
          <h1 className={pageTitle}>{ticket?.subject ?? 'Ticket details'}</h1>
          <p className={pageLead}>
            {ticket
              ? `${ticket.id} · Conversation with Coderz Support`
              : 'Review ticket details and continue the conversation.'}
          </p>
        </div>
        <Link to="/app/support" className={settingsBtnGhost}>
          <ArrowLeft size={15} aria-hidden="true" />
          Back to tickets
        </Link>
      </header>

      {status === 'loading' ? (
        <SupportState
          variant="loading"
          title="Loading ticket"
          description="Fetching the conversation and ticket details."
        />
      ) : null}

      {status === 'error' ? (
        <SupportState
          variant="error"
          title="Could not load this ticket"
          description={error || 'Something went wrong while loading ticket details.'}
          actionLabel="Try again"
          onAction={reload}
        />
      ) : null}

      {status === 'ready' && !ticket ? (
        <SupportState
          variant="error"
          title="Ticket not found"
          description="This ticket may have been removed, or the link is incorrect."
          actionLabel="Back to tickets"
          onAction={() => navigate('/app/support')}
        />
      ) : null}

      {status === 'ready' && ticket ? (
        <div className="grid grid-cols-[minmax(0,1fr)_260px] items-stretch gap-[22px] max-900:grid-cols-1">
          <section className={`${settingsPanel} flex h-full flex-col`} aria-labelledby="support-thread-title">
            <div className={settingsPanelIntro}>
              <h2 id="support-thread-title" className={settingsPanelTitle}>
                {hasSupportReply(ticket) ? 'Latest support reply' : 'Ticket status'}
              </h2>
              <p className={settingsPanelDesc}>
                {isTicketClosed(ticket.status)
                  ? 'This ticket is complete'
                  : hasSupportReply(ticket)
                    ? 'Review the latest response from our team'
                    : 'Waiting for a response from Coderz Support'}
              </p>
            </div>
            {replyError ? (
              <div className={settingsBannerError} role="alert">
                {replyError}
              </div>
            ) : null}
            <TicketThread
              ticket={ticket}
              sending={sending}
              resolving={resolving}
              onSend={handleSend}
              onResolve={handleResolve}
            />
          </section>

          <TicketInfoCard ticket={ticket} />
        </div>
      ) : null}
    </div>
  )
}

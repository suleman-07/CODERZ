import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Calendar, Hash, Tag } from 'lucide-react'
import { TicketBadge } from '@/features/support/components/TicketBadge'
import { TicketId } from '@/features/support/components/TicketId'
import { TicketThread } from '@/features/support/components/TicketThread'
import { SupportState } from '@/features/support/components/SupportState'
import { useSupport } from '@/features/support/hooks/useSupport'
import { useSettings } from '@/features/settings/hooks/useSettings'
import { formatTicketDateTime } from '@/features/support/lib/format'
import {
  pageEyebrow,
  pageHeader,
  pageLead,
  pageTitle,
  settingsBannerError,
  settingsBtnGhost,
  settingsCard,
  settingsLayout,
  settingsPanel,
  settingsPanelDesc,
  settingsPanelIntro,
  settingsPanelTitle,
  supportPage,
} from '@/features/settings/lib/tw'

const metaRow =
  'flex items-center justify-between gap-3 [&_span]:inline-flex [&_span]:items-center [&_span]:gap-1.5 [&_span]:text-[12.5px] [&_span]:text-muted [&_strong]:text-right [&_strong]:text-[13px] [&_strong]:text-ink'

export function TicketDetailsPage() {
  const { ticketId = '' } = useParams()
  const navigate = useNavigate()
  const { settings } = useSettings()
  const { tickets, status, error, reload, addReply } = useSupport()
  const [sending, setSending] = useState(false)
  const [replyError, setReplyError] = useState('')

  const ticket = useMemo(
    () => tickets.find((item) => item.id === ticketId),
    [tickets, ticketId],
  )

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
              ? `${ticket.id} · Conversation with Flokana Support`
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
        <div className={settingsLayout}>
          <aside
            className="sticky top-5 grid gap-3 max-900:static"
            aria-label="Ticket information"
          >
            <div className={`${settingsCard} gap-3`}>
              <div className={metaRow}>
                <span>
                  <Hash size={14} aria-hidden="true" />
                  Ticket ID
                </span>
                <TicketId id={ticket.id} />
              </div>
              <div className={metaRow}>
                <span>
                  <Tag size={14} aria-hidden="true" />
                  Status
                </span>
                <TicketBadge kind="status" value={ticket.status} />
              </div>
              <div className={metaRow}>
                <span>Category</span>
                <TicketBadge kind="category" value={ticket.category} />
              </div>
              <div className={metaRow}>
                <span>Priority</span>
                <TicketBadge kind="priority" value={ticket.priority} />
              </div>
              <div className={metaRow}>
                <span>
                  <Calendar size={14} aria-hidden="true" />
                  Created
                </span>
                <strong>{formatTicketDateTime(ticket.createdAt)}</strong>
              </div>
              <div className={metaRow}>
                <span>Last updated</span>
                <strong>{formatTicketDateTime(ticket.updatedAt)}</strong>
              </div>
            </div>
          </aside>

          <section className={settingsPanel} aria-labelledby="support-thread-title">
            <div className={settingsPanelIntro}>
              <h2 id="support-thread-title" className={settingsPanelTitle}>
                Conversation
              </h2>
              <p className={settingsPanelDesc}>
                {ticket.messages.length} message{ticket.messages.length === 1 ? '' : 's'}
              </p>
            </div>
            {replyError ? (
              <div className={settingsBannerError} role="alert">
                {replyError}
              </div>
            ) : null}
            <TicketThread
              ticket={ticket}
              userName={settings.profile.name}
              userAvatar={settings.profile.avatarDataUrl}
              sending={sending}
              onSend={handleSend}
            />
          </section>
        </div>
      ) : null}
    </div>
  )
}

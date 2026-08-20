import { type FormEvent, useState } from 'react'
import { Clock3, MessageSquare, Send, XCircle } from 'lucide-react'
import { SettingsModal } from '@/features/settings/components/SettingsModal'
import {
  canResolveTicket,
  formatTicketDate,
  formatTicketDateTime,
  getLatestSupportMessage,
  hasSupportReply,
  isTicketClosed,
} from '@/features/support/lib/format'
import type { SupportTicket } from '@/features/support/types'
import {
  settingsBannerError,
  settingsBannerSuccess,
  settingsBtnGhost,
  settingsBtnPrimary,
  settingsField,
  settingsStack,
  settingsTextarea,
} from '@/features/settings/lib/tw'

interface TicketThreadProps {
  ticket: SupportTicket
  sending: boolean
  resolving?: boolean
  onSend: (body: string) => void
  onResolve: (resolution: 'resolved' | 'closed') => void
}

export function TicketThread({
  ticket,
  sending,
  resolving = false,
  onSend,
  onResolve,
}: TicketThreadProps) {
  const [reply, setReply] = useState('')
  const [error, setError] = useState('')
  const [showReply, setShowReply] = useState(false)
  const [showCloseConfirm, setShowCloseConfirm] = useState(false)

  const closed = isTicketClosed(ticket.status)
  const latestAdminReply = getLatestSupportMessage(ticket)
  const awaitingAdmin = !hasSupportReply(ticket)
  const showActions = canResolveTicket(ticket)

  const handleSend = (event: FormEvent) => {
    event.preventDefault()
    const body = reply.trim()
    if (body.length < 2) {
      setError('Write a short reply before sending.')
      return
    }

    setError('')
    onSend(body)
    setReply('')
    setShowReply(false)
  }

  const confirmClose = () => {
    setShowCloseConfirm(false)
    onResolve('closed')
  }

  return (
    <div className={settingsStack}>
      {awaitingAdmin ? (
        <div className="rounded-[16px] border border-line bg-white p-[18px] shadow-[0_1px_2px_rgba(16,24,40,0.03)] dark:border-line dark:bg-[#121a2b]">
          <div className="flex items-start gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-lavender text-brand">
              <Clock3 size={18} aria-hidden />
            </span>
            <div>
              <h3 className="text-[14px] font-650 text-ink">Waiting for support</h3>
              <p className="mt-1 text-[13px] leading-normal text-muted">
                Your ticket has been submitted. Our team typically responds within one business
                day. You will see the latest admin reply here once support responds.
              </p>
            </div>
          </div>
        </div>
      ) : latestAdminReply ? (
        <article className="rounded-[16px] border border-[#e7e0ff] bg-[linear-gradient(180deg,#faf8ff_0%,#ffffff_100%)] p-[18px] shadow-[0_1px_2px_rgba(16,24,40,0.03)] dark:border-[rgba(109,75,240,0.28)] dark:bg-[#121a2b]">
          <header className="mb-3 flex items-center gap-2.5">
            <span
              className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-grad bg-origin-border text-sm font-bold text-white shadow-brand"
              aria-hidden="true"
            >
              ⁂
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <strong className="text-[13.5px] text-ink">{latestAdminReply.authorName}</strong>
                <span className="inline-flex h-[18px] items-center rounded-full bg-lavender px-2 text-[10px] font-bold tracking-[0.02em] text-brand-dark uppercase">
                  Admin
                </span>
              </div>
              <time
                className="mt-0.5 block text-[11.5px] text-muted"
                dateTime={latestAdminReply.createdAt}
              >
                Latest reply · {formatTicketDate(latestAdminReply.createdAt)}
              </time>
            </div>
          </header>
          <p className="whitespace-pre-wrap text-[13.5px] leading-[1.55] text-body">
            {latestAdminReply.body}
          </p>
          {latestAdminReply.imageDataUrl ? (
            <a
              href={latestAdminReply.imageDataUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 block w-fit"
            >
              <img
                src={latestAdminReply.imageDataUrl}
                alt={latestAdminReply.imageName || 'Attached screenshot'}
                className="max-h-[220px] max-w-full rounded-[10px] border border-line object-cover"
              />
            </a>
          ) : null}
        </article>
      ) : null}

      {showActions ? (
        <div
          className="rounded-[16px] border border-line bg-white p-[18px] dark:border-line dark:bg-[#121a2b]"
          role="region"
          aria-label="Ticket actions"
        >
          <p className="mb-3.5 text-[13px] text-muted">
            Did this resolve your issue? Close the ticket, or send a reply if you still need help.
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className={`${settingsBtnPrimary} h-[36px] px-3.5`}
              disabled={resolving}
              onClick={() => setShowCloseConfirm(true)}
            >
              <XCircle size={15} aria-hidden />
              Close Ticket
            </button>
            <button
              type="button"
              className={`${settingsBtnGhost} h-[36px] px-3.5`}
              onClick={() => setShowReply((current) => !current)}
            >
              <MessageSquare size={15} aria-hidden />
              {showReply ? 'Hide reply' : 'Reply'}
            </button>
          </div>
        </div>
      ) : null}

      {!closed && (showReply || awaitingAdmin) ? (
        <form
          className="grid gap-4 rounded-[16px] border border-line bg-white p-[18px] shadow-[0_1px_2px_rgba(16,24,40,0.03)] dark:border-line dark:bg-[#121a2b]"
          onSubmit={handleSend}
        >
          {error ? (
            <div className={settingsBannerError} role="alert">
              {error}
            </div>
          ) : null}
          <label className={settingsField}>
            <span>{awaitingAdmin ? 'Add more detail' : 'Your reply'}</span>
            <textarea
              className={settingsTextarea}
              rows={4}
              value={reply}
              placeholder={
                awaitingAdmin
                  ? 'Share any extra context while you wait for support…'
                  : 'Tell support what still needs to be fixed…'
              }
              onChange={(event) => {
                setReply(event.target.value)
                if (error) setError('')
              }}
            />
          </label>
          <div className="flex justify-end gap-2">
            {showReply && !awaitingAdmin ? (
              <button
                type="button"
                className={`${settingsBtnGhost} h-[38px] px-3.5`}
                onClick={() => {
                  setShowReply(false)
                  setReply('')
                  setError('')
                }}
              >
                Cancel
              </button>
            ) : null}
            <button
              type="submit"
              className={`${settingsBtnPrimary} h-[38px] px-[14px]`}
              disabled={sending}
            >
              <Send size={14} aria-hidden="true" />
              {sending ? 'Sending…' : 'Send reply'}
            </button>
          </div>
        </form>
      ) : null}

      {closed ? (
        <div className={settingsBannerSuccess} role="status">
          <strong className="font-650">
            {ticket.status === 'resolved' ? 'Ticket resolved' : 'Ticket closed'}
          </strong>
          <span className="mt-0.5 block text-[12.5px] font-normal leading-[1.45]">
            {latestAdminReply
              ? `Last support reply on ${formatTicketDateTime(latestAdminReply.createdAt)}. This ticket no longer accepts new replies.`
              : 'This ticket no longer accepts new replies.'}
          </span>
        </div>
      ) : null}

      {showCloseConfirm ? (
        <SettingsModal
          title="Close this ticket?"
          description="You will not be able to send more replies after closing. Only close the ticket if you no longer need support on this issue."
          onClose={() => setShowCloseConfirm(false)}
          footer={
            <>
              <button
                type="button"
                className={`${settingsBtnGhost} h-[36px] px-3.5`}
                disabled={resolving}
                onClick={() => setShowCloseConfirm(false)}
              >
                Cancel
              </button>
              <button
                type="button"
                className={`${settingsBtnPrimary} h-[36px] px-3.5`}
                disabled={resolving}
                onClick={confirmClose}
              >
                {resolving ? 'Closing…' : 'Close ticket'}
              </button>
            </>
          }
        >
          <p className="text-[13px] leading-normal text-muted">
            Ticket <strong className="text-ink">{ticket.id}</strong> will be marked as closed in
            your support list.
          </p>
        </SettingsModal>
      ) : null}
    </div>
  )
}

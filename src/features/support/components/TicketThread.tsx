import { type FormEvent, useState } from 'react'
import { Send } from 'lucide-react'
import { getInitials } from '@/features/settings/constants/defaults'
import { formatTicketDateTime } from '@/features/support/lib/format'
import type { SupportTicket } from '@/features/support/types'
import { cn } from '@/shared/lib/cn'

interface TicketThreadProps {
  ticket: SupportTicket
  userName: string
  userAvatar?: string | null
  sending: boolean
  onSend: (body: string) => void
}

export function TicketThread({
  ticket,
  userName,
  userAvatar,
  sending,
  onSend,
}: TicketThreadProps) {
  const [reply, setReply] = useState('')
  const [error, setError] = useState('')
  const canReply = ticket.status !== 'resolved' && ticket.status !== 'closed'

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
  }

  return (
    <div className="settings-stack">
      <div className="settings-card support-thread">
        {ticket.messages.map((message) => {
          const isSupport = message.author === 'support'
          const name = isSupport ? message.authorName : userName
          const initials = getInitials(name)

          return (
            <article
              key={message.id}
              className={cn(
                'support-message',
                isSupport && 'support-message--support',
              )}
            >
              {isSupport ? (
                <span className="support-message__avatar support-message__avatar--brand" aria-hidden="true">
                  ⁂
                </span>
              ) : userAvatar ? (
                <img className="support-message__avatar" src={userAvatar} alt="" />
              ) : (
                <span className="support-message__avatar" aria-hidden="true">
                  {initials}
                </span>
              )}
              <div className="support-message__body">
                <header>
                  <strong>{name}</strong>
                  <time dateTime={message.createdAt}>
                    {formatTicketDateTime(message.createdAt)}
                  </time>
                </header>
                <p>{message.body}</p>
              </div>
            </article>
          )
        })}
      </div>

      {canReply ? (
        <form className="settings-card" onSubmit={handleSend}>
          {error ? (
            <div className="settings-banner is-error" role="alert">
              {error}
            </div>
          ) : null}
          <label className="settings-field">
            <span>Reply</span>
            <textarea
              rows={4}
              value={reply}
              placeholder="Add more detail or a follow-up question…"
              onChange={(event) => {
                setReply(event.target.value)
                if (error) setError('')
              }}
            />
          </label>
          <div className="support-form__actions">
            <button type="submit" className="settings-save" disabled={sending}>
              <Send size={14} aria-hidden="true" />
              {sending ? 'Sending…' : 'Send reply'}
            </button>
          </div>
        </form>
      ) : (
        <div className="support-state support-state--compact" role="status">
          <p>This ticket is {ticket.status === 'resolved' ? 'resolved' : 'closed'} and no longer accepts replies.</p>
        </div>
      )}
    </div>
  )
}

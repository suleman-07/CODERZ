import { type FormEvent, useState } from 'react'
import { Send } from 'lucide-react'
import { getInitials } from '@/features/settings/constants/defaults'
import { formatTicketDateTime } from '@/features/support/lib/format'
import type { SupportTicket } from '@/features/support/types'
import { cn } from '@/shared/lib/cn'
import {
  settingsBannerError,
  settingsCard,
  settingsField,
  settingsBtnPrimary,
  settingsStack,
  settingsTextarea,
} from '@/features/settings/lib/tw'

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
    <div className={settingsStack}>
      <div className={`${settingsCard} gap-[14px]`}>
        {ticket.messages.map((message) => {
          const isSupport = message.author === 'support'
          const name = isSupport ? message.authorName : userName
          const initials = getInitials(name)

          return (
            <article
              key={message.id}
              className={cn('flex items-start gap-3', isSupport && 'group/support')}
            >
              {isSupport ? (
                <span
                  className="inline-flex size-9 shrink-0 items-center justify-center rounded-[11px] bg-lavender text-base font-bold text-brand-dark"
                  aria-hidden="true"
                >
                  ⁂
                </span>
              ) : userAvatar ? (
                <img
                  className="inline-flex size-9 shrink-0 rounded-[11px] object-cover"
                  src={userAvatar}
                  alt=""
                />
              ) : (
                <span
                  className="inline-flex size-9 shrink-0 items-center justify-center rounded-[11px] bg-[linear-gradient(145deg,#1f2a44,#0e1b3d)] text-[11px] font-bold text-white"
                  aria-hidden="true"
                >
                  {initials}
                </span>
              )}
              <div
                className={cn(
                  'min-w-0 flex-1 rounded-[14px] border border-line bg-soft px-[14px] py-3 dark:border-line dark:bg-[#121a2b]',
                  isSupport &&
                    'border-[#e7e0ff] bg-[#faf8ff] dark:border-[rgba(109,75,240,0.28)] dark:bg-[rgba(109,75,240,0.12)]',
                )}
              >
                <header className="mb-1.5 flex items-baseline justify-between gap-3 max-900:flex-col max-900:gap-0.5">
                  <strong className="text-[13px] text-ink">{name}</strong>
                  <time className="whitespace-nowrap text-xs text-muted" dateTime={message.createdAt}>
                    {formatTicketDateTime(message.createdAt)}
                  </time>
                </header>
                <p className="whitespace-pre-wrap text-[13.5px] leading-[1.55] text-body">
                  {message.body}
                </p>
                {message.imageDataUrl ? (
                  <a
                    href={message.imageDataUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 block w-fit"
                  >
                    <img
                      src={message.imageDataUrl}
                      alt={message.imageName || 'Attached screenshot'}
                      className="max-h-[220px] max-w-full rounded-[10px] border border-line object-cover"
                    />
                  </a>
                ) : null}
              </div>
            </article>
          )
        })}
      </div>

      {canReply ? (
        <form className={settingsCard} onSubmit={handleSend}>
          {error ? (
            <div className={settingsBannerError} role="alert">
              {error}
            </div>
          ) : null}
          <label className={settingsField}>
            <span>Reply</span>
            <textarea
              className={settingsTextarea}
              rows={4}
              value={reply}
              placeholder="Add more detail or a follow-up question…"
              onChange={(event) => {
                setReply(event.target.value)
                if (error) setError('')
              }}
            />
          </label>
          <div className="flex justify-end gap-2">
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
      ) : (
        <div
          className="grid justify-items-center gap-2 rounded-[18px] border border-solid border-line bg-soft px-[18px] py-[18px] text-center dark:border-line dark:bg-[#121a2b]"
          role="status"
        >
          <p className="max-w-[42ch] text-[13.5px] leading-[1.5] text-muted">
            This ticket is {ticket.status === 'resolved' ? 'resolved' : 'closed'} and no longer
            accepts replies.
          </p>
        </div>
      )}
    </div>
  )
}

import { useCallback, useEffect, useState } from 'react'
import { nextTicketId } from '@/features/support/lib/format'
import { loadTickets, saveTickets } from '@/features/support/lib/storage'
import {
  SUPPORT_CHANGED_EVENT,
  SUPPORT_STORAGE_KEY,
  type CreateTicketDraft,
  type SupportTicket,
} from '@/features/support/types'

type LoadState = 'loading' | 'ready' | 'error'

const LOAD_DELAY_MS = 320

export function useSupport() {
  const [tickets, setTickets] = useState<SupportTicket[]>([])
  const [status, setStatus] = useState<LoadState>('loading')
  const [error, setError] = useState('')
  const [requestId, setRequestId] = useState(0)

  const reload = useCallback(() => {
    setRequestId((value) => value + 1)
  }, [])

  useEffect(() => {
    let cancelled = false
    setStatus('loading')
    setError('')

    const timer = window.setTimeout(() => {
      if (cancelled) return
      try {
        setTickets(loadTickets())
        setStatus('ready')
      } catch (err) {
        setTickets([])
        setError(
          err instanceof Error
            ? err.message
            : 'Could not load support tickets.',
        )
        setStatus('error')
      }
    }, LOAD_DELAY_MS)

    return () => {
      cancelled = true
      window.clearTimeout(timer)
    }
  }, [requestId])

  useEffect(() => {
    const onChange = (event: Event) => {
      const detail = (event as CustomEvent<SupportTicket[]>).detail
      if (detail) {
        setTickets(detail)
        return
      }
      try {
        setTickets(loadTickets())
      } catch {
        setError('Could not refresh support tickets.')
        setStatus('error')
      }
    }

    const onStorage = (event: StorageEvent) => {
      if (event.key !== SUPPORT_STORAGE_KEY) return
      try {
        setTickets(loadTickets())
        setStatus('ready')
        setError('')
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'Could not load support tickets.',
        )
        setStatus('error')
      }
    }

    window.addEventListener(SUPPORT_CHANGED_EVENT, onChange)
    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener(SUPPORT_CHANGED_EVENT, onChange)
      window.removeEventListener('storage', onStorage)
    }
  }, [])

  const persist = useCallback((next: SupportTicket[]) => {
    saveTickets(next)
    setTickets(next)
    setStatus('ready')
    setError('')
  }, [])

  const createTicket = useCallback(
    (draft: CreateTicketDraft, authorName: string) => {
      const now = new Date().toISOString()
      const ticket: SupportTicket = {
        id: nextTicketId(tickets),
        subject: draft.subject.trim(),
        category: draft.category,
        priority: 'medium',
        status: 'open',
        createdAt: now,
        updatedAt: now,
        messages: [
          {
            id: `msg-${Date.now().toString(36)}`,
            author: 'user',
            authorName,
            body: draft.description.trim(),
            createdAt: now,
            ...(draft.imageDataUrl
              ? {
                  imageName: draft.imageName,
                  imageDataUrl: draft.imageDataUrl,
                }
              : {}),
          },
        ],
      }

      persist([ticket, ...tickets])
      return ticket
    },
    [persist, tickets],
  )

  const addReply = useCallback(
    (ticketId: string, body: string, authorName: string) => {
      const now = new Date().toISOString()
      persist(
        tickets.map((ticket) =>
          ticket.id === ticketId
            ? {
                ...ticket,
                status: ticket.status === 'waiting' ? 'open' : ticket.status,
                updatedAt: now,
                messages: [
                  ...ticket.messages,
                  {
                    id: `msg-${Date.now().toString(36)}`,
                    author: 'user',
                    authorName,
                    body: body.trim(),
                    createdAt: now,
                  },
                ],
              }
            : ticket,
        ),
      )
    },
    [persist, tickets],
  )

  return {
    tickets,
    status,
    error,
    reload,
    createTicket,
    addReply,
  }
}

import { DEFAULT_TICKETS } from '@/features/support/constants/tickets'
import {
  SUPPORT_CHANGED_EVENT,
  SUPPORT_STORAGE_KEY,
  type SupportTicket,
  type TicketCategory,
  type TicketMessage,
  type TicketPriority,
  type TicketStatus,
} from '@/features/support/types'

const CATEGORIES = new Set<TicketCategory>([
  'account',
  'billing',
  'technical',
  'feature',
  'other',
])

const PRIORITIES = new Set<TicketPriority>(['low', 'medium', 'high', 'urgent'])

const STATUSES = new Set<TicketStatus>([
  'open',
  'in_progress',
  'waiting',
  'resolved',
  'closed',
])

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value)
}

function normalizeMessage(raw: unknown, index: number): TicketMessage | null {
  if (!isRecord(raw)) return null
  if (typeof raw.body !== 'string' || !raw.body.trim()) return null

  return {
    id: typeof raw.id === 'string' ? raw.id : `msg-${index}`,
    author: raw.author === 'support' ? 'support' : 'user',
    authorName:
      typeof raw.authorName === 'string' && raw.authorName.trim()
        ? raw.authorName
        : raw.author === 'support'
          ? 'Coderz Support'
          : 'You',
    body: raw.body.trim(),
    createdAt:
      typeof raw.createdAt === 'string' ? raw.createdAt : new Date().toISOString(),
    ...(typeof raw.imageName === 'string' && raw.imageName.trim()
      ? { imageName: raw.imageName.trim() }
      : {}),
    ...(typeof raw.imageDataUrl === 'string' &&
    raw.imageDataUrl.startsWith('data:image/')
      ? { imageDataUrl: raw.imageDataUrl }
      : {}),
  }
}

function normalizeTicket(raw: unknown): SupportTicket | null {
  if (!isRecord(raw)) return null
  if (typeof raw.id !== 'string' || typeof raw.subject !== 'string') return null
  if (!CATEGORIES.has(raw.category as TicketCategory)) return null
  if (!PRIORITIES.has(raw.priority as TicketPriority)) return null
  if (!STATUSES.has(raw.status as TicketStatus)) return null

  const messages = Array.isArray(raw.messages)
    ? raw.messages
        .map((message, index) => normalizeMessage(message, index))
        .filter((message): message is TicketMessage => Boolean(message))
    : []

  if (messages.length === 0) return null

  return {
    id: raw.id,
    subject: raw.subject,
    category: raw.category as TicketCategory,
    priority: raw.priority as TicketPriority,
    status: raw.status as TicketStatus,
    createdAt:
      typeof raw.createdAt === 'string' ? raw.createdAt : messages[0].createdAt,
    updatedAt:
      typeof raw.updatedAt === 'string'
        ? raw.updatedAt
        : messages[messages.length - 1].createdAt,
    ...(typeof raw.lastViewedAt === 'string' ? { lastViewedAt: raw.lastViewedAt } : {}),
    messages,
  }
}

export function loadTickets(): SupportTicket[] {
  const raw = localStorage.getItem(SUPPORT_STORAGE_KEY)
  if (!raw) return structuredClone(DEFAULT_TICKETS)

  const parsed: unknown = JSON.parse(raw)
  if (!Array.isArray(parsed)) {
    throw new Error('Support ticket data is invalid.')
  }

  const tickets = parsed
    .map(normalizeTicket)
    .filter((ticket): ticket is SupportTicket => Boolean(ticket))

  return tickets.length > 0 ? tickets : structuredClone(DEFAULT_TICKETS)
}

export function saveTickets(tickets: SupportTicket[]) {
  localStorage.setItem(SUPPORT_STORAGE_KEY, JSON.stringify(tickets))
  window.dispatchEvent(
    new CustomEvent(SUPPORT_CHANGED_EVENT, { detail: tickets }),
  )
}

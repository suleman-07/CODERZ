export type TicketCategory =
  | 'account'
  | 'billing'
  | 'technical'
  | 'feature'
  | 'other'

export type TicketPriority = 'low' | 'medium' | 'high' | 'urgent'

export type TicketStatus =
  | 'open'
  | 'in_progress'
  | 'waiting'
  | 'resolved'
  | 'closed'

export type TicketAuthor = 'user' | 'support'

export interface TicketMessage {
  id: string
  author: TicketAuthor
  authorName: string
  body: string
  createdAt: string
}

export interface SupportTicket {
  id: string
  subject: string
  category: TicketCategory
  priority: TicketPriority
  status: TicketStatus
  createdAt: string
  updatedAt: string
  messages: TicketMessage[]
}

export interface CreateTicketDraft {
  subject: string
  category: TicketCategory
  priority: TicketPriority
  description: string
}

export const SUPPORT_STORAGE_KEY = 'flokana.support'
export const SUPPORT_CHANGED_EVENT = 'flokana:support-changed'

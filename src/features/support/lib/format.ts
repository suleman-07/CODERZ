import type { SupportTicket, TicketStatus } from '@/features/support/types'

export function displayTicketStatus(status: TicketStatus): 'open' | 'closed' {
  return status === 'closed' || status === 'resolved' ? 'closed' : 'open'
}

export function isTicketClosed(status: TicketStatus) {
  return status === 'closed' || status === 'resolved'
}

export function hasSupportReply(ticket: SupportTicket) {
  return ticket.messages.some((message) => message.author === 'support')
}

export function canResolveTicket(ticket: SupportTicket) {
  return !isTicketClosed(ticket.status) && hasSupportReply(ticket)
}

export function getLatestSupportMessage(ticket: SupportTicket) {
  for (let index = ticket.messages.length - 1; index >= 0; index -= 1) {
    const message = ticket.messages[index]
    if (message.author === 'support') return message
  }
  return null
}

export function hasNewMessage(ticket: SupportTicket) {
  const last = ticket.messages[ticket.messages.length - 1]
  if (!last || last.author !== 'support') return false
  if (!ticket.lastViewedAt) return true
  return last.createdAt > ticket.lastViewedAt
}

const dateFormatter = new Intl.DateTimeFormat('en', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
})

const dateTimeFormatter = new Intl.DateTimeFormat('en', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
})

export function formatTicketDate(iso: string) {
  return dateFormatter.format(new Date(iso))
}

export function formatTicketDateTime(iso: string) {
  return dateTimeFormatter.format(new Date(iso))
}

export function nextTicketId(tickets: SupportTicket[]) {
  const max = tickets.reduce((highest, ticket) => {
    const match = ticket.id.match(/TCK-(\d+)/)
    const value = match ? Number(match[1]) : 0
    return value > highest ? value : highest
  }, 1048)

  return `TCK-${max + 1}`
}

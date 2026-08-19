import type { SupportTicket } from '@/features/support/types'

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

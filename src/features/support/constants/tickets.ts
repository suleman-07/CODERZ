import type {
  CreateTicketDraft,
  SupportTicket,
  TicketCategory,
  TicketPriority,
  TicketStatus,
} from '@/features/support/types'

export const CATEGORY_LABELS: Record<TicketCategory, string> = {
  account: 'Account',
  billing: 'Billing',
  technical: 'Technical',
  feature: 'Feature request',
  other: 'Other',
}

export const PRIORITY_LABELS: Record<TicketPriority, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
  urgent: 'Urgent',
}

export const STATUS_LABELS: Record<TicketStatus, string> = {
  open: 'Open',
  in_progress: 'In progress',
  waiting: 'Waiting',
  resolved: 'Resolved',
  closed: 'Closed',
}

export const TICKET_CATEGORIES = Object.entries(CATEGORY_LABELS) as [
  TicketCategory,
  string,
][]

export const TICKET_PRIORITIES = Object.entries(PRIORITY_LABELS) as [
  TicketPriority,
  string,
][]

export const EMPTY_TICKET_DRAFT: CreateTicketDraft = {
  subject: '',
  category: 'technical',
  priority: 'medium',
  description: '',
}

export const DEFAULT_TICKETS: SupportTicket[] = [
  {
    id: 'TCK-1048',
    subject: 'Live preview stays blank after a successful build',
    category: 'technical',
    priority: 'high',
    status: 'open',
    createdAt: '2026-08-16T09:12:00.000Z',
    updatedAt: '2026-08-16T09:12:00.000Z',
    messages: [
      {
        id: 'msg-1048-1',
        author: 'user',
        authorName: 'Imran Ashiq',
        body: 'The Pulse Fitness project builds successfully, but the live preview pane stays blank. Refreshing the workspace does not help. This started after the last template update.',
        createdAt: '2026-08-16T09:12:00.000Z',
      },
    ],
  },
  {
    id: 'TCK-1044',
    subject: 'Monthly credits reset earlier than expected',
    category: 'billing',
    priority: 'medium',
    status: 'in_progress',
    createdAt: '2026-08-12T14:40:00.000Z',
    updatedAt: '2026-08-15T11:05:00.000Z',
    messages: [
      {
        id: 'msg-1044-1',
        author: 'user',
        authorName: 'Imran Ashiq',
        body: 'My credit balance dropped from 42 to 8 overnight without a matching build. Can you confirm whether usage was applied to the wrong workspace?',
        createdAt: '2026-08-12T14:40:00.000Z',
      },
      {
        id: 'msg-1044-2',
        author: 'support',
        authorName: 'Flokana Support',
        body: 'Thanks for the report — we can see a usage spike on Aug 12. We are reconciling the credit ledger and will follow up once the adjustment is confirmed.',
        createdAt: '2026-08-15T11:05:00.000Z',
      },
    ],
  },
  {
    id: 'TCK-1039',
    subject: 'Need to change the email on this workspace',
    category: 'account',
    priority: 'low',
    status: 'waiting',
    createdAt: '2026-08-08T08:22:00.000Z',
    updatedAt: '2026-08-10T16:18:00.000Z',
    messages: [
      {
        id: 'msg-1039-1',
        author: 'user',
        authorName: 'Imran Ashiq',
        body: 'Please move this workspace from you@flokana.dev to a company email. I can verify ownership from the current inbox.',
        createdAt: '2026-08-08T08:22:00.000Z',
      },
      {
        id: 'msg-1039-2',
        author: 'support',
        authorName: 'Flokana Support',
        body: 'We can help with that. Reply with the new email address and confirm you still have access to you@flokana.dev so we can send a verification link.',
        createdAt: '2026-08-10T16:18:00.000Z',
      },
    ],
  },
  {
    id: 'TCK-1027',
    subject: 'Export generated code as a GitHub repository',
    category: 'feature',
    priority: 'medium',
    status: 'resolved',
    createdAt: '2026-07-21T10:00:00.000Z',
    updatedAt: '2026-07-29T13:44:00.000Z',
    messages: [
      {
        id: 'msg-1027-1',
        author: 'user',
        authorName: 'Imran Ashiq',
        body: 'It would save a lot of time if we could push a finished project straight to GitHub instead of downloading a zip.',
        createdAt: '2026-07-21T10:00:00.000Z',
      },
      {
        id: 'msg-1027-2',
        author: 'support',
        authorName: 'Flokana Support',
        body: 'Great suggestion. GitHub export is on the near-term roadmap. We will notify you when the beta opens for Pro workspaces.',
        createdAt: '2026-07-29T13:44:00.000Z',
      },
    ],
  },
  {
    id: 'TCK-1012',
    subject: 'Cannot invite a teammate from a personal email',
    category: 'other',
    priority: 'urgent',
    status: 'closed',
    createdAt: '2026-06-03T18:10:00.000Z',
    updatedAt: '2026-06-05T09:30:00.000Z',
    messages: [
      {
        id: 'msg-1012-1',
        author: 'user',
        authorName: 'Imran Ashiq',
        body: 'Invites to Gmail addresses fail immediately with a generic error. Work emails go through.',
        createdAt: '2026-06-03T18:10:00.000Z',
      },
      {
        id: 'msg-1012-2',
        author: 'support',
        authorName: 'Flokana Support',
        body: 'This was a domain allow-list bug. Personal inboxes are accepted again, and the failed invite can be resent from Team.',
        createdAt: '2026-06-05T09:30:00.000Z',
      },
    ],
  },
]

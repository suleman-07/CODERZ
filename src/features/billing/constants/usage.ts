export type CreditActionKind =
  | 'rebuild'
  | 'preview'
  | 'generate'
  | 'setup'
  | 'template'

export interface CreditUsageRow {
  id: string
  date: string
  action: string
  kind: CreditActionKind
  project: string
  credits: number
}

export const CREDIT_USAGE: CreditUsageRow[] = [
  {
    id: 'use-1',
    date: '2026-08-20T09:12:00.000Z',
    action: 'AI rebuild',
    kind: 'rebuild',
    project: 'Pulse Fitness',
    credits: 8,
  },
  {
    id: 'use-2',
    date: '2026-08-19T16:40:00.000Z',
    action: 'Live preview',
    kind: 'preview',
    project: 'Pulse Fitness',
    credits: 2,
  },
  {
    id: 'use-3',
    date: '2026-08-18T11:05:00.000Z',
    action: 'Generate UI',
    kind: 'generate',
    project: 'Invoice Desk',
    credits: 6,
  },
  {
    id: 'use-4',
    date: '2026-08-16T09:22:00.000Z',
    action: 'Auth setup',
    kind: 'setup',
    project: 'Invoice Desk',
    credits: 4,
  },
  {
    id: 'use-5',
    date: '2026-08-14T14:18:00.000Z',
    action: 'Template start',
    kind: 'template',
    project: 'Waitlist Page',
    credits: 3,
  },
]

export const CREDIT_RESET_AT = '2026-09-01T00:00:00.000Z'
export const CREDIT_PERIOD_START = '2026-08-01T00:00:00.000Z'

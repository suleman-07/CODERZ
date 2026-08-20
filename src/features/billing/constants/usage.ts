export interface CreditUsageRow {
  id: string
  date: string
  action: string
  project: string
  credits: number
}

export const CREDIT_USAGE: CreditUsageRow[] = [
  {
    id: 'use-1',
    date: '2026-08-20T09:12:00.000Z',
    action: 'AI rebuild',
    project: 'Pulse Fitness',
    credits: 8,
  },
  {
    id: 'use-2',
    date: '2026-08-19T16:40:00.000Z',
    action: 'Live preview',
    project: 'Pulse Fitness',
    credits: 2,
  },
  {
    id: 'use-3',
    date: '2026-08-18T11:05:00.000Z',
    action: 'Generate UI',
    project: 'Invoice Desk',
    credits: 6,
  },
  {
    id: 'use-4',
    date: '2026-08-16T09:22:00.000Z',
    action: 'Auth setup',
    project: 'Invoice Desk',
    credits: 4,
  },
  {
    id: 'use-5',
    date: '2026-08-14T14:18:00.000Z',
    action: 'Template start',
    project: 'Waitlist Page',
    credits: 3,
  },
]

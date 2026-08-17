import type { ChatMessage, Project } from '@/features/projects/types'

export const PROMPT_SUGGESTIONS = [
  'SaaS landing page with pricing and waitlist',
  'Internal admin dashboard with charts and roles',
  'Habit tracker with streaks and calendar heatmap',
  'Agency portfolio with case studies and contact form',
] as const

export const MOCK_PROJECTS: Project[] = [
  {
    id: 'proj-pulse',
    name: 'Pulse Analytics',
    description: 'Realtime metrics dashboard for product teams',
    status: 'published',
    starred: true,
    shared: false,
    owner: 'You',
    updatedAt: '2 hours ago',
    previewTone: 'lavender',
    publishedUrl: '#',
  },
  {
    id: 'proj-atelier',
    name: 'Atelier Store',
    description: 'Premium ecommerce storefront with cart flows',
    status: 'building',
    starred: true,
    shared: true,
    owner: 'You',
    updatedAt: 'Yesterday',
    previewTone: 'sunset',
  },
  {
    id: 'proj-northstar',
    name: 'Northstar CRM',
    description: 'Lightweight CRM for founders and sales pods',
    status: 'draft',
    starred: false,
    shared: false,
    owner: 'You',
    updatedAt: '3 days ago',
    previewTone: 'ocean',
  },
  {
    id: 'proj-orbit',
    name: 'Orbit Docs',
    description: 'Docs site with search, changelog, and API pages',
    status: 'published',
    starred: false,
    shared: true,
    owner: 'Maya Chen',
    updatedAt: '5 days ago',
    previewTone: 'mint',
    publishedUrl: '#',
  },
  {
    id: 'proj-ledger',
    name: 'Ledger Lite',
    description: 'Invoice tracker with Stripe-ready checkout',
    status: 'draft',
    starred: false,
    shared: false,
    owner: 'You',
    updatedAt: '1 week ago',
    previewTone: 'sand',
  },
  {
    id: 'proj-signal',
    name: 'Signal Board',
    description: 'Kanban board with AI summaries and automations',
    status: 'published',
    starred: true,
    shared: false,
    owner: 'You',
    updatedAt: '2 weeks ago',
    previewTone: 'lavender',
    publishedUrl: '#',
  },
]

export const PROJECT_CHAT: Record<string, ChatMessage[]> = {
  'proj-pulse': [
    {
      id: 'm1',
      role: 'user',
      content:
        'Build a realtime analytics dashboard with KPI cards, a trend chart, and a filterable activity table.',
      timestamp: '10:12 AM',
    },
    {
      id: 'm2',
      role: 'assistant',
      content:
        'Created the Pulse shell with a sidebar, KPI strip, area chart, and activity table. Next I can wire mock filters or add a live preview theme toggle.',
      timestamp: '10:13 AM',
    },
    {
      id: 'm3',
      role: 'user',
      content: 'Add a date range picker and a green “healthy” state for conversion rate.',
      timestamp: '10:18 AM',
    },
    {
      id: 'm4',
      role: 'assistant',
      content:
        'Done. Date range sits in the top bar, and conversion now shows a healthy badge when above 3.2%. Preview is live on the right.',
      timestamp: '10:19 AM',
    },
  ],
}

export const DEFAULT_CHAT: ChatMessage[] = [
  {
    id: 'd1',
    role: 'assistant',
    content:
      'Describe the app you want to build. I’ll generate the UI, data layer, and a live preview as we go.',
    timestamp: 'Just now',
  },
]

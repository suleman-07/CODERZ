import type { Template, TemplateCategory } from '@/features/templates/types'

export const TEMPLATE_CATEGORIES: { id: TemplateCategory; label: string }[] = [
  { id: 'all', label: 'All templates' },
  { id: 'landing', label: 'Landing' },
  { id: 'saas', label: 'SaaS' },
  { id: 'ecommerce', label: 'Ecommerce' },
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'internal', label: 'Internal' },
]

export const MOCK_TEMPLATES: Template[] = [
  {
    id: 'tpl-saas-waitlist',
    name: 'SaaS Waitlist',
    description: 'Product landing with hero, pricing teaser, and email capture.',
    category: 'landing',
    prompt:
      'Build a SaaS waitlist landing page with a bold hero, feature grid, pricing teaser, FAQ, and email capture form.',
    previewTone: 'lavender',
    tags: ['Waitlist', 'Marketing'],
    popular: true,
  },
  {
    id: 'tpl-agency-site',
    name: 'Agency Studio',
    description: 'Portfolio site with case studies, services, and contact.',
    category: 'portfolio',
    prompt:
      'Build an agency portfolio website with case studies, services, team section, and a contact form.',
    previewTone: 'sunset',
    tags: ['Agency', 'Case studies'],
    popular: true,
  },
  {
    id: 'tpl-storefront',
    name: 'Boutique Store',
    description: 'Product grid, product detail, cart drawer, and checkout shell.',
    category: 'ecommerce',
    prompt:
      'Build a boutique ecommerce storefront with a product grid, product detail page, cart drawer, and checkout shell.',
    previewTone: 'sand',
    tags: ['Shop', 'Cart'],
    new: true,
  },
  {
    id: 'tpl-analytics',
    name: 'Pulse Analytics',
    description: 'KPI cards, trend chart, filters, and an activity table.',
    category: 'dashboard',
    prompt:
      'Build a realtime analytics dashboard with KPI cards, trend chart, date filters, and a filterable activity table.',
    previewTone: 'ocean',
    tags: ['Charts', 'Admin'],
    popular: true,
  },
  {
    id: 'tpl-crm',
    name: 'Founder CRM',
    description: 'Lightweight CRM for deals, contacts, and follow-ups.',
    category: 'saas',
    prompt:
      'Build a lightweight CRM for founders with contacts, deal pipeline, notes, and follow-up reminders.',
    previewTone: 'mint',
    tags: ['CRM', 'Pipeline'],
  },
  {
    id: 'tpl-habit',
    name: 'Habit Tracker',
    description: 'Streaks, calendar heatmap, and daily check-ins.',
    category: 'saas',
    prompt:
      'Build a habit tracker with streaks, calendar heatmap, daily check-ins, and dark mode.',
    previewTone: 'lavender',
    tags: ['Streaks', 'Calendar'],
    new: true,
  },
  {
    id: 'tpl-docs',
    name: 'Product Docs',
    description: 'Docs shell with sidebar nav, search, and changelog.',
    category: 'saas',
    prompt:
      'Build a product docs site with sidebar navigation, search, article layout, and a changelog page.',
    previewTone: 'mint',
    tags: ['Docs', 'Search'],
  },
  {
    id: 'tpl-admin',
    name: 'Team Admin',
    description: 'Internal admin with users, roles, and audit log.',
    category: 'internal',
    prompt:
      'Build an internal admin dashboard with user management, roles, settings, and an audit log.',
    previewTone: 'ocean',
    tags: ['Admin', 'Roles'],
  },
  {
    id: 'tpl-invoice',
    name: 'Invoice Desk',
    description: 'Create invoices, track payments, and export PDFs.',
    category: 'internal',
    prompt:
      'Build an invoice tracker with client list, invoice editor, payment status, and PDF export.',
    previewTone: 'sand',
    tags: ['Finance', 'PDF'],
  },
  {
    id: 'tpl-kanban',
    name: 'Signal Board',
    description: 'Kanban board with columns, cards, and AI summaries.',
    category: 'dashboard',
    prompt:
      'Build a kanban board with drag-and-drop columns, card details, filters, and AI task summaries.',
    previewTone: 'sunset',
    tags: ['Kanban', 'Tasks'],
  },
  {
    id: 'tpl-personal',
    name: 'Personal Site',
    description: 'Clean personal homepage with projects and writing.',
    category: 'portfolio',
    prompt:
      'Build a personal portfolio site with intro, selected projects, writing list, and contact links.',
    previewTone: 'mint',
    tags: ['Personal', 'Blog'],
  },
  {
    id: 'tpl-pricing',
    name: 'Pricing Launch',
    description: 'Launch page focused on plans, comparison, and CTA.',
    category: 'landing',
    prompt:
      'Build a pricing-focused launch page with plan comparison, feature matrix, testimonials, and a primary CTA.',
    previewTone: 'lavender',
    tags: ['Pricing', 'Launch'],
  },
]

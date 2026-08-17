import {
  Brain,
  Database,
  Globe,
  LayoutDashboard,
  Server,
  Sparkles,
} from 'lucide-react'
import type { MegaMenuConfig } from '@/shared/types/megaMenu'

export const FEATURES_MEGA_MENU: MegaMenuConfig = {
  rows: [
    {
      title: 'Build',
      items: [
        {
          title: 'Web apps',
          description: 'Polished product UIs from a single prompt.',
          icon: Globe,
          href: '#platform',
        },
        {
          title: 'Admin dashboards',
          description: 'Charts, tables, and role-based views.',
          icon: LayoutDashboard,
          href: '#platform',
        },
        {
          title: 'Internal tools',
          description: 'Secure workflows that replace spreadsheets.',
          icon: Database,
          href: '#features',
        },
      ],
    },
    {
      title: 'AI engine',
      items: [
        {
          title: 'AI page designer',
          description: 'Layouts, copy, and components instantly.',
          icon: Sparkles,
          href: '#platform',
          badge: 'New',
        },
        {
          title: 'Backend generator',
          description: 'APIs, auth, and business logic for you.',
          icon: Server,
          href: '#platform',
        },
        {
          title: 'Code intelligence',
          description: 'Understand, refactor, and extend code.',
          icon: Brain,
          href: '#features',
        },
      ],
    },
  ],
  promo: {
    eyebrow: 'Platform',
    title: 'See Flokana build an app live',
    description:
      'Watch a full-stack product take shape from a chat — UI, backend, and preview.',
    ctaLabel: 'Watch the platform',
    ctaHref: '#platform',
  },
  footerLinks: [
    { label: 'Browse all features →', href: '#features' },
    { label: 'View pricing →', href: '/pricing' },
  ],
}

/** @deprecated Prefer FEATURES_MEGA_MENU.rows */
export const FEATURES_MEGA_MENU_ROWS = FEATURES_MEGA_MENU.rows

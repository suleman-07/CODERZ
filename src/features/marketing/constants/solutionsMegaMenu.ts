import {
  Building2,
  Briefcase,
  Layers,
  Rocket,
  Shield,
  Workflow,
} from 'lucide-react'
import type { MegaMenuConfig } from '@/shared/types/megaMenu'

export const SOLUTIONS_MEGA_MENU: MegaMenuConfig = {
  rows: [
    {
      title: 'By team',
      items: [
        {
          title: 'Startups',
          description: 'Ship an MVP from idea to deploy in days.',
          icon: Rocket,
          href: '#solutions',
        },
        {
          title: 'Product teams',
          description: 'Prototype, validate, and iterate without waiting on eng.',
          icon: Layers,
          href: '#solutions',
        },
        {
          title: 'Agencies',
          description: 'Deliver client apps faster with reusable templates.',
          icon: Briefcase,
          href: '#solutions',
          badge: 'Popular',
        },
      ],
    },
    {
      title: 'By need',
      items: [
        {
          title: 'Internal tools',
          description: 'Replace spreadsheets with secure admin workflows.',
          icon: Workflow,
          href: '#solutions',
        },
        {
          title: 'Enterprise',
          description: 'SSO, audit trails, and governance built in.',
          icon: Building2,
          href: '#solutions',
        },
        {
          title: 'Security & compliance',
          description: 'SOC 2–ready controls for regulated teams.',
          icon: Shield,
          href: '#features',
        },
      ],
    },
  ],
  promo: {
    eyebrow: 'Customer story',
    title: 'How Meridian ships ops tools 4× faster',
    description:
      'One orchestration layer for billing, support, and reporting — without adding headcount.',
    ctaLabel: 'Read the story',
    ctaHref: '#solutions',
  },
  footerLinks: [
    { label: 'Explore all solutions →', href: '#solutions' },
    { label: 'Talk to sales →', href: '#contact' },
  ],
}

/** @deprecated Prefer SOLUTIONS_MEGA_MENU.rows */
export const SOLUTIONS_MEGA_MENU_ROWS = SOLUTIONS_MEGA_MENU.rows

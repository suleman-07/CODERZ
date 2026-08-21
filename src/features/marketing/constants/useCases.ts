import type { UseCase } from '@/features/marketing/types'

export const USE_CASES: UseCase[] = [
  {
    id: 'cloudspire',
    company: 'Cloudspire',
    logoColor: '#B692F6',
    industry: 'SaaS',
    title: 'How Cloudspire increased onboarding by 30% with Flokana',
    description:
      'Cloudspire replaced manual onboarding handoffs with automated welcome flows, CRM sync, and account provisioning across sales and customer success.',
    highlights: [
      'HubSpot, Slack & Stripe connected',
      'Onboarding time cut from 5 days to 2',
      'Live in production within 2 weeks',
    ],
    metric: '+30% onboarding completion',
    href: '#',
  },
  {
    id: 'meridian',
    company: 'Meridian',
    logoColor: '#6D4BF0',
    industry: 'Operations',
    title: 'How Meridian automates business models with Flokana',
    description:
      'Meridian unified billing, support tickets, and weekly reporting into one orchestration layer that runs 24/7—without adding engineering headcount.',
    highlights: [
      'Zendesk, QuickBooks & Notion synced',
      '14 repetitive tasks fully automated',
      'Ops team saves 12+ hours every week',
    ],
    metric: '12 hrs saved weekly',
    href: '#',
    featured: true,
  },
  {
    id: 'cartlane',
    company: 'Cartlane',
    logoColor: '#2ED3B7',
    industry: 'E-commerce',
    title: 'How Cartlane boosted conversion by 65% with Flokana',
    description:
      'Cartlane deployed personalized follow-ups, lead scoring, and checkout recovery workflows that turned more visitors into paying customers.',
    highlights: [
      'Shopify, Klaviyo & Google Analytics',
      'Abandoned-cart flows triggered in real time',
      'A/B tested 3 automation variants',
    ],
    metric: '+65% conversion lift',
    href: '#',
  },
]

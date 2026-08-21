import type { BillingSettings } from '@/features/settings/types'

export type AppPlanId = BillingSettings['plan']
export type BillingCycle = 'monthly' | 'yearly'

export interface AppPlan {
  id: AppPlanId | 'studio'
  name: string
  eyebrow: string
  monthly: string
  yearly: string
  period: string
  credits: number | 'custom'
  description: string
  features: string[]
  recommended?: boolean
}

export const APP_PLANS: AppPlan[] = [
  {
    id: 'free',
    name: 'Free',
    eyebrow: 'Start building',
    monthly: '$0',
    yearly: '$0',
    period: 'forever',
    credits: 42,
    description: 'Ship your first public app and learn the Coderz workspace.',
    features: [
      '42 credits each month',
      'Public projects only',
      'Community templates',
      'Email support',
    ],
  },
  {
    id: 'pro',
    name: 'Builder',
    eyebrow: 'Recommended',
    monthly: '$29',
    yearly: '$23',
    period: '/month',
    credits: 500,
    description: 'For makers who want private apps, custom domains, and faster builds.',
    recommended: true,
    features: [
      '500 credits each month',
      'Private projects & custom domains',
      'Priority build queue',
      'Live chat support',
    ],
  },
  {
    id: 'studio',
    name: 'Studio',
    eyebrow: 'For teams',
    monthly: '$99',
    yearly: '$79',
    period: '/month',
    credits: 2000,
    description: 'Shared workspaces, roles, and higher limits for product teams.',
    features: [
      '2,000 credits each month',
      'Up to 10 seats',
      'Shared workspaces & roles',
      'Centralized billing',
    ],
  },
]

export const PLAN_CREDITS: Record<AppPlanId, number> = {
  free: 42,
  pro: 500,
}

export const PLAN_LABEL: Record<AppPlanId, string> = {
  free: 'Free',
  pro: 'Builder',
}

export const COMPARE_ROWS = [
  { label: 'Monthly credits', free: '42', pro: '500', studio: '2,000' },
  { label: 'Private projects', free: '—', pro: 'Yes', studio: 'Yes' },
  { label: 'Custom domains', free: '—', pro: 'Yes', studio: 'Yes' },
  { label: 'Team seats', free: '1', pro: '1', studio: '10' },
  { label: 'Support', free: 'Email', pro: 'Live chat', studio: 'Priority' },
] as const

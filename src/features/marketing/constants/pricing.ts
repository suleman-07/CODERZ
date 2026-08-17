import type { PricingFaqItem, PricingPlan } from '@/features/marketing/types'

export const PRICING_HERO = {
  eyebrow: 'Pricing',
  title: 'Simple plans that scale with you',
  subtitle:
    'Start free, upgrade when you need more credits and private projects. No credit card required to try Flokana.',
} as const

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'free',
    name: 'Free',
    priceMonthly: '$0',
    priceYearly: '$0',
    periodMonthly: 'forever',
    periodYearly: 'forever',
    description: 'Explore the AI builder and ship your first public projects.',
    cta: 'Get started',
    href: '/app',
    features: [
      '42 monthly credits',
      'Public projects',
      'Community templates',
      'Email support',
      'Deploy to Flokana hosting',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    priceMonthly: '$29',
    priceYearly: '$23',
    periodMonthly: '/month',
    periodYearly: '/month',
    description: 'For builders who need private projects, higher limits, and priority builds.',
    cta: 'Upgrade to Pro',
    href: '/app/settings?section=billing',
    featured: true,
    badge: 'Most popular',
    features: [
      '500 monthly credits',
      'Private projects & custom domains',
      'Priority build queue',
      'Live chat support',
      'Team sharing coming soon',
    ],
  },
  {
    id: 'business',
    name: 'Business',
    priceMonthly: '$99',
    priceYearly: '$79',
    periodMonthly: '/month',
    periodYearly: '/month',
    description: 'For growing teams that need collaboration, shared workspaces, and higher limits.',
    cta: 'Start Business',
    href: '/#contact',
    features: [
      '2,000 monthly credits',
      'Up to 10 team seats',
      'Shared workspaces & roles',
      'Centralized billing',
      'Priority chat + email support',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    priceMonthly: 'Custom',
    priceYearly: 'Custom',
    periodMonthly: '',
    periodYearly: '',
    description: 'Security, compliance, and dedicated support for larger organizations.',
    cta: 'Contact sales',
    href: '/#contact',
    features: [
      'Unlimited credits & seats',
      'On-premise & private cloud',
      'SSO / SAML & audit logs',
      'Dedicated account manager',
      'Custom SLAs & compliance',
    ],
  },
]

export const PRICING_FAQS: PricingFaqItem[] = [
  {
    question: 'Can I switch plans later?',
    answer:
      'Yes. Upgrade to Pro or Business anytime, or contact sales for Enterprise. You can also switch back to Free if your needs change.',
  },
  {
    question: 'What are credits?',
    answer:
      'Credits power AI generation and builds. Free includes 42 credits per month, Pro includes 500, and Business includes 2,000. Unused credits do not roll over.',
  },
  {
    question: 'Do you offer annual billing?',
    answer:
      'Yes. Toggle to Yearly to save about 20% on Pro ($23/mo) and Business ($79/mo). Enterprise can be billed annually under a custom agreement.',
  },
  {
    question: 'Is there a free trial of Pro?',
    answer:
      'You can start on Free with no credit card. Upgrade to Pro or Business when you need private projects, team seats, or more credits.',
  },
]

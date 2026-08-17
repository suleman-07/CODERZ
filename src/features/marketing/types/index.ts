export interface NavLink {
  label: string
  href: string
}

import type { LucideIcon } from 'lucide-react'

export interface Feature {
  icon: LucideIcon
  title: string
  description: string
}

export interface UseCase {
  id: string
  company: string
  logoColor: string
  industry: string
  title: string
  description: string
  highlights: string[]
  metric: string
  href: string
  featured?: boolean
}

export interface FaqItem {
  question: string
  answer: string
}

export interface PricingPlan {
  id: string
  name: string
  priceMonthly: string
  priceYearly: string
  periodMonthly: string
  periodYearly: string
  description: string
  cta: string
  href: string
  features: string[]
  featured?: boolean
  badge?: string
}

export type PricingFaqItem = FaqItem
export type PricingBillingCycle = 'monthly' | 'yearly'

export interface FooterLink {
  label: string
  href: string
  badge?: string
  external?: boolean
}

export interface FooterColumn {
  title: string
  links: FooterLink[]
}

export type FooterSocialNetwork =
  | 'x'
  | 'linkedin'
  | 'github'
  | 'youtube'
  | 'discord'

export interface FooterSocialLink {
  label: string
  href: string
  network: FooterSocialNetwork
}

export interface FooterComplianceBadge {
  label: string
  description: string
}

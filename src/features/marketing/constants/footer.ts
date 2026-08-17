import type {
  FooterColumn,
  FooterComplianceBadge,
  FooterSocialLink,
} from '@/features/marketing/types'

export const FOOTER_TAGLINE =
  'Build production-ready apps and websites by chatting with AI. From idea to deploy in minutes.'

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: 'Product',
    links: [
      { label: 'AI App Builder', href: '#features' },
      { label: 'Templates', href: '#' },
      { label: 'Integrations', href: '#' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Changelog', href: '#' },
      { label: 'Enterprise', href: '#' },
    ],
  },
  {
    title: 'Solutions',
    links: [
      { label: 'Startups', href: '#solutions' },
      { label: 'Product teams', href: '#solutions' },
      { label: 'Agencies', href: '#solutions' },
      { label: 'Internal tools', href: '#solutions' },
      { label: 'Enterprise', href: '#' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Documentation', href: '#' },
      { label: 'API reference', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Community', href: '#' },
      { label: 'Help center', href: '#' },
      { label: 'System status', href: '#', external: true },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Flokana', href: '#' },
      { label: 'Careers', href: '#', badge: 'Hiring' },
      { label: 'Press', href: '#' },
      { label: 'Partners', href: '#' },
      { label: 'Contact', href: '#contact' },
      { label: 'Request a demo', href: '#contact' },
    ],
  },
]

export const FOOTER_LEGAL_LINKS = [
  { label: 'Privacy', href: '#' },
  { label: 'Terms', href: '#' },
  { label: 'Security', href: '#' },
  { label: 'Cookies', href: '#' },
] as const

export const FOOTER_SOCIALS: FooterSocialLink[] = [
  { label: 'X (Twitter)', href: '#', network: 'x' },
  { label: 'LinkedIn', href: '#', network: 'linkedin' },
  { label: 'GitHub', href: '#', network: 'github' },
  { label: 'YouTube', href: '#', network: 'youtube' },
  { label: 'Discord', href: '#', network: 'discord' },
]

export const FOOTER_COMPLIANCE: FooterComplianceBadge[] = [
  {
    label: 'SOC 2 Type II',
    description: 'Independently audited security controls',
  },
  {
    label: 'ISO 27001',
    description: 'Information security management',
  },
  {
    label: 'GDPR',
    description: 'EU data protection ready',
  },
  {
    label: 'SSO / SAML',
    description: 'Enterprise identity & access',
  },
]

export const FOOTER_NEWSLETTER = {
  title: 'Ship faster with Flokana',
  description:
    'Product updates, launch templates, and AI builder tips — once a month, no spam.',
  placeholder: 'Work email',
  cta: 'Subscribe',
} as const

import type { LucideIcon } from 'lucide-react'

export interface MegaMenuItem {
  title: string
  description: string
  icon: LucideIcon
  href?: string
  badge?: string
}

/** One labeled group of items (rendered as a column or stacked row). */
export interface MegaMenuRow {
  title: string
  items: MegaMenuItem[]
}

/** @deprecated Use MegaMenuRow — kept for temporary aliasing. */
export type MegaMenuColumn = MegaMenuRow

export interface MegaMenuPromo {
  eyebrow: string
  title: string
  description: string
  ctaLabel: string
  ctaHref: string
}

export interface MegaMenuFooterLink {
  label: string
  href: string
}

export interface MegaMenuConfig {
  rows: MegaMenuRow[]
  promo?: MegaMenuPromo
  footerLinks?: MegaMenuFooterLink[]
}

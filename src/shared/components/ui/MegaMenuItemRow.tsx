import { ArrowUpRight } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/shared/lib/cn'

interface MegaMenuItemRowProps {
  title: string
  description: string
  icon: LucideIcon
  href?: string
  badge?: string
  onSelect?: () => void
}

export function MegaMenuItemRow({
  title,
  description,
  icon: Icon,
  href = '#',
  badge,
  onSelect,
}: MegaMenuItemRowProps) {
  return (
    <a
      href={href}
      role="menuitem"
      onClick={onSelect}
      className="mega-menu-item"
    >
      <span className="mega-menu-item-icon" aria-hidden>
        <Icon size={18} strokeWidth={1.75} />
      </span>
      <span className="mega-menu-item-copy">
        <span className="mega-menu-item-title-row">
          <span className="mega-menu-item-title">{title}</span>
          {badge ? <span className="mega-menu-item-badge">{badge}</span> : null}
        </span>
        <span className="mega-menu-item-desc">{description}</span>
      </span>
      <ArrowUpRight
        className="mega-menu-item-arrow"
        size={14}
        strokeWidth={2.25}
        aria-hidden
      />
    </a>
  )
}

interface MegaMenuPromoCardProps {
  eyebrow: string
  title: string
  description: string
  ctaLabel: string
  ctaHref: string
  onSelect?: () => void
  className?: string
}

export function MegaMenuPromoCard({
  eyebrow,
  title,
  description,
  ctaLabel,
  ctaHref,
  onSelect,
  className,
}: MegaMenuPromoCardProps) {
  return (
    <a
      href={ctaHref}
      className={cn('mega-menu-promo', className)}
      onClick={onSelect}
    >
      <span className="mega-menu-promo__glow" aria-hidden />
      <span className="mega-menu-promo__eyebrow">{eyebrow}</span>
      <strong className="mega-menu-promo__title">{title}</strong>
      <span className="mega-menu-promo__desc">{description}</span>
      <span className="mega-menu-promo__cta">
        {ctaLabel}
        <ArrowUpRight size={14} strokeWidth={2.25} aria-hidden />
      </span>
    </a>
  )
}

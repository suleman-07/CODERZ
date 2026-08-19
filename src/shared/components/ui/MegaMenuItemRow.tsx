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
      className="group flex w-full items-start gap-[11px] rounded-[12px] border border-transparent bg-transparent p-2.5 text-left text-inherit no-underline transition-[background-color_0.15s_ease,border-color_0.15s_ease,transform_0.15s_ease] hover:border-[rgba(234,236,240,0.95)] hover:bg-[linear-gradient(180deg,#fafbfd_0%,#f4f6fa_100%)] focus-visible:outline-none focus-visible:shadow-[0_0_0_2px_rgba(109,75,240,0.2)]"
    >
      <span
        className="flex size-9 shrink-0 items-center justify-center rounded-[10px] border border-[rgba(109,75,240,0.08)] bg-lavender text-brand transition-[background-color_0.15s_ease,color_0.15s_ease,border-color_0.15s_ease,transform_0.15s_ease] group-hover:-translate-y-px group-hover:border-[rgba(109,75,240,0.16)] group-hover:bg-[rgba(109,75,240,0.14)] group-hover:text-brand-dark"
        aria-hidden
      >
        <Icon size={18} strokeWidth={1.75} />
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-[3px] pt-px">
        <span className="flex flex-wrap items-center gap-[7px]">
          <span className="text-[13.5px] font-[650] leading-[1.25] tracking-[-0.01em] text-ink">
            {title}
          </span>
          {badge ? (
            <span className="rounded-full bg-lavender px-[7px] py-0.5 text-[10px] font-bold leading-[1.4] tracking-[0.02em] text-brand uppercase">
              {badge}
            </span>
          ) : null}
        </span>
        <span className="line-clamp-2 overflow-hidden text-[12px] leading-[1.4] text-muted">
          {description}
        </span>
      </span>
      <ArrowUpRight
        className="mt-[3px] shrink-0 text-faint opacity-0 -translate-x-0.5 translate-y-0.5 transition-[opacity_0.15s_ease,transform_0.15s_ease,color_0.15s_ease] group-hover:translate-x-0 group-hover:translate-y-0 group-hover:text-brand group-hover:opacity-100"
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
      className={cn(
        'relative m-2.5 flex min-h-full flex-col justify-end gap-2 overflow-hidden rounded-[14px] bg-[linear-gradient(160deg,rgba(14,27,61,0.92)_0%,rgba(90,56,219,0.88)_55%,rgba(230,75,180,0.78)_100%),#0e1b3d] px-[18px] py-5 text-white no-underline transition-[transform_0.18s_ease,box-shadow_0.18s_ease] hover:-translate-y-px hover:shadow-[0_12px_28px_rgba(109,75,240,0.28)] max-1100:m-[0_12px_12px] max-1100:min-h-0',
        className,
      )}
      onClick={onSelect}
    >
      <span
        className="pointer-events-none absolute -right-[20%] -bottom-[30%] size-40 rounded-full bg-[radial-gradient(circle,rgba(255,95,168,0.45),transparent_70%)]"
        aria-hidden
      />
      <span className="relative text-[11px] font-bold tracking-[0.08em] text-white/70 uppercase">
        {eyebrow}
      </span>
      <strong className="relative text-[16px] font-[650] leading-[1.3] tracking-[-0.02em]">
        {title}
      </strong>
      <span className="relative text-[12.5px] leading-[1.5] text-white/[0.78]">
        {description}
      </span>
      <span className="relative mt-1.5 inline-flex items-center gap-[5px] text-[13px] font-[650] text-white">
        {ctaLabel}
        <ArrowUpRight size={14} strokeWidth={2.25} aria-hidden />
      </span>
    </a>
  )
}

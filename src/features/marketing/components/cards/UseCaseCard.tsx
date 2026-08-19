import { ArrowRight, Check } from 'lucide-react'
import type { CSSProperties } from 'react'
import type { UseCase } from '@/features/marketing/types'
import { cn } from '@/shared/lib/cn'

function UseCaseLogo({
  company,
  logoColor,
}: Pick<UseCase, 'company' | 'logoColor'>) {
  return (
    <div className="flex items-center gap-2 text-[13px] font-semibold text-ink">
      <span
        className="size-[18px] shrink-0 rounded-full"
        style={{ background: logoColor }}
        aria-hidden
      />
      <span>{company}</span>
    </div>
  )
}

export function UseCaseCard({
  company,
  logoColor,
  industry,
  title,
  description,
  highlights,
  metric,
  href,
  featured = false,
}: UseCase) {
  return (
    <article
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-[14px] border border-line bg-white p-6 shadow-none transition-[transform_0.25s_ease,border-color_0.2s] hover:border-[#d8ccfb] max-380:p-[20px_18px]',
        featured &&
          'z-[2] scale-[1.06] hover:scale-[1.06] max-960:scale-100 max-960:hover:scale-100',
      )}
      style={{ '--uc-accent': logoColor } as CSSProperties}
    >
      <span
        className="pointer-events-none absolute -top-14 -right-14 size-[132px] rounded-full bg-[color-mix(in_srgb,var(--uc-accent,var(--blue))_18%,var(--lavender)_82%)] opacity-90 blur-[18px] transition-[opacity_0.25s_ease,transform_0.25s_ease] group-hover:scale-[1.08] group-hover:opacity-100"
        aria-hidden
      />
      {featured && (
        <span
          className="pointer-events-none absolute top-0 right-6 left-6 h-[3px] rounded-[0_0_4px_4px] bg-brand-grad"
          aria-hidden
        />
      )}

      <div className="relative z-[1] mb-4 flex items-start justify-between gap-3 max-640:flex-col max-640:items-start max-640:gap-2.5">
        <UseCaseLogo company={company} logoColor={logoColor} />
        <span className="shrink-0 rounded-full bg-lavender px-2.5 py-1 text-[10px] font-semibold tracking-[0.04em] text-brand uppercase">
          {industry}
        </span>
      </div>

      <h3 className="relative z-[1] mb-2.5 text-[15.5px] font-semibold leading-[1.45] text-ink">
        {title}
      </h3>
      <p className="relative z-[1] mb-[14px] text-[13px] leading-[1.6] text-muted">
        {description}
      </p>

      <ul className="relative z-[1] mb-[14px] flex list-none flex-col gap-2 p-0">
        {highlights.map((item) => (
          <li
            key={item}
            className="flex items-start gap-2 text-[12px] leading-[1.45] text-body max-380:text-[11px]"
          >
            <Check
              className="mt-px shrink-0 text-brand"
              size={13}
              strokeWidth={2.5}
              aria-hidden
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <span className="relative z-[1] mb-4 inline-flex w-fit rounded-lg border border-line bg-soft px-2.5 py-[5px] text-[11px] font-semibold text-ink">
        {metric}
      </span>

      <a
        className="relative z-[1] mt-auto inline-flex w-fit items-center gap-1.5 text-[13px] font-semibold text-brand transition-[gap_0.2s] group-hover:gap-2.5"
        href={href}
      >
        Read story
        <ArrowRight size={14} strokeWidth={2.25} aria-hidden />
      </a>
    </article>
  )
}

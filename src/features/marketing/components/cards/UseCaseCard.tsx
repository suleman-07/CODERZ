import { ArrowRight, Check } from 'lucide-react'
import type { CSSProperties } from 'react'
import type { UseCase } from '@/features/marketing/types'
import { cn } from '@/shared/lib/cn'

function UseCaseLogo({
  company,
  logoColor,
}: Pick<UseCase, 'company' | 'logoColor'>) {
  return (
    <div className="uc-logo">
      <span className="uc-logo__mark" style={{ background: logoColor }} aria-hidden />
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
      className={cn('uc-card', featured && 'center')}
      style={{ '--uc-accent': logoColor } as CSSProperties}
    >
      <span className="uc-card__deco" aria-hidden />
      {featured && <span className="uc-card__accent" aria-hidden />}

      <div className="uc-card__head">
        <UseCaseLogo company={company} logoColor={logoColor} />
        <span className="uc-card__industry">{industry}</span>
      </div>

      <h3>{title}</h3>
      <p className="uc-card__desc">{description}</p>

      <ul className="uc-card__highlights">
        {highlights.map((item) => (
          <li key={item}>
            <Check size={13} strokeWidth={2.5} aria-hidden />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <span className="uc-card__metric">{metric}</span>

      <a className="uc-link" href={href}>
        Read story
        <ArrowRight size={14} strokeWidth={2.25} aria-hidden />
      </a>
    </article>
  )
}

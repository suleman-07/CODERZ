import type { Feature } from '@/features/marketing/types'

export function FeatureCard({ icon: Icon, title, description }: Feature) {
  return (
    <article className="fcard">
      <span className="fcard__deco" aria-hidden />
      <span className="ic">
        <Icon size={26} strokeWidth={2} aria-hidden />
      </span>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  )
}

import { Check } from 'lucide-react'
import type { PricingBillingCycle, PricingPlan } from '@/features/marketing/types'
import { Button } from '@/shared/components/ui/Button'
import { cn } from '@/shared/lib/cn'

interface PricingCardProps {
  plan: PricingPlan
  billing: PricingBillingCycle
}

export function PricingCard({ plan, billing }: PricingCardProps) {
  const isYearly = billing === 'yearly'
  const price = isYearly ? plan.priceYearly : plan.priceMonthly
  const period = isYearly ? plan.periodYearly : plan.periodMonthly
  const showYearlyHint =
    isYearly &&
    plan.priceMonthly !== plan.priceYearly &&
    plan.priceYearly !== 'Custom'

  return (
    <article
      className={cn('pricing-card', plan.featured && 'pricing-card--featured')}
    >
      {plan.badge ? <span className="pricing-card__badge">{plan.badge}</span> : null}

      <header className="pricing-card__head">
        <h3>{plan.name}</h3>
        <p>{plan.description}</p>
      </header>

      <div className="pricing-card__price">
        <span className="pricing-card__amount">{price}</span>
        {period ? (
          <span className="pricing-card__period">{period}</span>
        ) : null}
      </div>
      {showYearlyHint ? (
        <p className="pricing-card__billed">Billed annually</p>
      ) : (
        <p className="pricing-card__billed pricing-card__billed--spacer" aria-hidden="true">
          &nbsp;
        </p>
      )}

      <Button
        variant={plan.featured ? 'primary' : 'light'}
        href={plan.href}
        className="pricing-card__cta"
      >
        {plan.cta}
      </Button>

      <ul className="pricing-card__features">
        {plan.features.map((feature) => (
          <li key={feature}>
            <Check size={16} aria-hidden="true" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </article>
  )
}

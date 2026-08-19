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
      className={cn(
        'relative flex flex-col rounded-[20px] border border-[rgba(234,236,240,0.95)] bg-white px-5 pt-6 pb-[22px] shadow-card transition-[transform_0.2s,box-shadow_0.2s] hover:-translate-y-0.5 hover:shadow-card-hover',
        plan.featured &&
          'border-[1.5px] border-transparent bg-[linear-gradient(#fff,#fff)_padding-box,linear-gradient(135deg,rgba(109,75,240,0.35),rgba(230,75,180,0.28))_border-box] shadow-[0_12px_40px_rgba(109,75,240,0.14),0_10px_36px_rgba(16,24,40,0.06)]',
      )}
    >
      {plan.badge ? (
        <span className="absolute top-4 right-4 rounded-full bg-lavender px-2.5 py-[5px] text-[11px] font-semibold tracking-[0.02em] text-brand">
          {plan.badge}
        </span>
      ) : null}

      <header>
        <h3 className="text-[18px] font-semibold tracking-[-0.01em] text-ink">
          {plan.name}
        </h3>
        <p className="mt-2 min-h-[42px] text-[13.5px] leading-[1.55] text-body">
          {plan.description}
        </p>
      </header>

      <div className="mt-[22px] mb-5 flex items-baseline gap-1">
        <span className="text-[34px] leading-none font-semibold tracking-[-0.03em] text-ink">
          {price}
        </span>
        {period ? (
          <span className="text-[14px] text-muted">{period}</span>
        ) : null}
      </div>
      {showYearlyHint ? (
        <p>Billed annually</p>
      ) : (
        <p aria-hidden="true">&nbsp;</p>
      )}

      <Button
        variant={plan.featured ? 'primary' : 'light'}
        href={plan.href}
        className="w-full justify-center text-center"
      >
        {plan.cta}
      </Button>

      <ul className="mt-[22px] flex list-none flex-col gap-3 border-t border-line pt-5">
        {plan.features.map((feature) => (
          <li
            key={feature}
            className="flex items-start gap-2.5 text-[13.5px] leading-[1.45] text-body"
          >
            <Check className="mt-px shrink-0 text-brand" size={16} aria-hidden="true" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </article>
  )
}

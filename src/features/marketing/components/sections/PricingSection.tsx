import { useState } from 'react'
import { PricingCard } from '@/features/marketing/components/cards/PricingCard'
import {
  PRICING_FAQS,
  PRICING_HERO,
  PRICING_PLANS,
} from '@/features/marketing/constants/pricing'
import type { PricingBillingCycle } from '@/features/marketing/types'
import { Container } from '@/shared/components/ui/Container'
import { cn } from '@/shared/lib/cn'

export function PricingSection() {
  const [billing, setBilling] = useState<PricingBillingCycle>('monthly')
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <>
      <section className="pt-12 pb-6 text-center">
        <Container>
          <div className="mb-[14px] text-center text-[13px] font-semibold text-brand">
            {PRICING_HERO.eyebrow}
          </div>
          <h1 className="mx-auto max-w-[640px] text-[clamp(32px,4.5vw,48px)] font-semibold leading-[1.15] tracking-[-0.03em] text-ink max-640:text-[clamp(22px,5.5vw,28px)]">
            {PRICING_HERO.title}
          </h1>
          <p className="mx-auto mt-4 max-w-[520px] text-[16px] leading-[1.65] text-body">
            {PRICING_HERO.subtitle}
          </p>

          <div role="group" aria-label="Billing period">
            <button
              type="button"
              aria-pressed={billing === 'monthly'}
              onClick={() => setBilling('monthly')}
            >
              Monthly
            </button>
            <button
              type="button"
              aria-pressed={billing === 'yearly'}
              onClick={() => setBilling('yearly')}
            >
              Yearly
              <span>Save 20%</span>
            </button>
          </div>
        </Container>
      </section>

      <section className="pt-4 pb-section-y" aria-label="Pricing plans">
        <Container wide>
          <div className="grid grid-cols-4 items-stretch gap-4 max-960:mx-auto max-960:max-w-[720px] max-960:grid-cols-2 max-640:max-w-[420px] max-640:grid-cols-1">
            {PRICING_PLANS.map((plan) => (
              <PricingCard key={plan.id} plan={plan} billing={billing} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-soft py-section-y text-center">
        <Container>
          <div className="mb-[14px] text-center text-[13px] font-semibold text-brand">
            FAQs
          </div>
          <h2 className="text-center text-[clamp(24px,3vw,32px)] font-semibold tracking-[-0.02em] max-640:text-[clamp(22px,5.5vw,28px)]">
            Pricing questions
          </h2>
          <p className="mt-2.5 text-[13.5px] text-muted">
            Everything you need to know about plans and billing
          </p>

          <div className="mx-auto mt-10 max-w-[720px] text-left">
            {PRICING_FAQS.map((faq, index) => {
              const isOpen = openIndex === index
              return (
                <div key={faq.question} className="border-b border-line">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 border-none bg-transparent px-1 py-[22px] text-left text-[15px] font-medium text-ink max-560:px-0 max-560:py-[18px] max-560:text-[14px]"
                    onClick={() =>
                      setOpenIndex((current) =>
                        current === index ? null : index,
                      )
                    }
                    aria-expanded={isOpen}
                  >
                    {faq.question}
                    <span
                      className={cn(
                        'shrink-0 text-[20px] font-light text-faint transition-all duration-[250ms]',
                        isOpen && 'rotate-45 text-brand',
                      )}
                    >
                      +
                    </span>
                  </button>
                  <div
                    className={cn(
                      'overflow-hidden text-[13.5px] leading-[1.7] text-body transition-[max-height_0.3s_ease]',
                      isOpen ? 'max-h-[200px] pb-[22px]' : 'max-h-0',
                    )}
                  >
                    {faq.answer}
                  </div>
                </div>
              )
            })}
          </div>
        </Container>
      </section>
    </>
  )
}

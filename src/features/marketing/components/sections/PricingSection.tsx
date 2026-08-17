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
      <section className="section pricing-hero">
        <Container>
          <div className="eyebrow" style={{ textAlign: 'center' }}>
            {PRICING_HERO.eyebrow}
          </div>
          <h1>{PRICING_HERO.title}</h1>
          <p className="pricing-hero__sub">{PRICING_HERO.subtitle}</p>

          <div className="pricing-toggle" role="group" aria-label="Billing period">
            <button
              type="button"
              className={cn(
                'pricing-toggle__option',
                billing === 'monthly' && 'is-active',
              )}
              aria-pressed={billing === 'monthly'}
              onClick={() => setBilling('monthly')}
            >
              Monthly
            </button>
            <button
              type="button"
              className={cn(
                'pricing-toggle__option',
                billing === 'yearly' && 'is-active',
              )}
              aria-pressed={billing === 'yearly'}
              onClick={() => setBilling('yearly')}
            >
              Yearly
              <span className="pricing-toggle__save">Save 20%</span>
            </button>
          </div>
        </Container>
      </section>

      <section className="section pricing-plans" aria-label="Pricing plans">
        <Container wide>
          <div className="pricing-grid">
            {PRICING_PLANS.map((plan) => (
              <PricingCard key={plan.id} plan={plan} billing={billing} />
            ))}
          </div>
        </Container>
      </section>

      <section className="section faq pricing-faq">
        <Container>
          <div className="eyebrow" style={{ textAlign: 'center' }}>
            FAQs
          </div>
          <h2>Pricing questions</h2>
          <p className="sub">Everything you need to know about plans and billing</p>

          <div className="faq-list">
            {PRICING_FAQS.map((faq, index) => {
              const isOpen = openIndex === index
              return (
                <div
                  key={faq.question}
                  className={`faq-item${isOpen ? ' open' : ''}`}
                >
                  <button
                    type="button"
                    className="faq-q"
                    onClick={() =>
                      setOpenIndex((current) =>
                        current === index ? null : index,
                      )
                    }
                    aria-expanded={isOpen}
                  >
                    {faq.question}
                    <span className="x">+</span>
                  </button>
                  <div className="faq-a">{faq.answer}</div>
                </div>
              )
            })}
          </div>
        </Container>
      </section>
    </>
  )
}

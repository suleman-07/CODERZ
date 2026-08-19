import { FeatureCard } from '@/features/marketing/components/cards/FeatureCard'
import { FEATURES } from '@/features/marketing/constants/features'
import { Container } from '@/shared/components/ui/Container'

export function FeaturesSection() {
  return (
    <section className="py-section-y" id="features">
      <Container>
        <div className="mb-[14px] text-[13px] font-semibold text-brand">Key Features</div>
        <h2 className="max-w-[560px] text-[clamp(26px,3.4vw,36px)] font-semibold leading-[1.25] tracking-[-0.02em] max-640:text-[clamp(22px,5.5vw,28px)]">
          We help you build complex automations in the simplest way.
        </h2>
        <div className="mt-12 grid grid-cols-4 gap-5 max-960:grid-cols-2 max-560:grid-cols-1">
          {FEATURES.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </Container>
    </section>
  )
}

import { FeatureCard } from '@/features/marketing/components/cards/FeatureCard'
import { FEATURES } from '@/features/marketing/constants/features'
import { Container } from '@/shared/components/ui/Container'

export function FeaturesSection() {
  return (
    <section className="section features" id="features">
      <Container>
        <div className="eyebrow">Key Features</div>
        <h2>We help you build complex automations in the simplest way.</h2>
        <div className="feature-grid">
          {FEATURES.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </Container>
    </section>
  )
}

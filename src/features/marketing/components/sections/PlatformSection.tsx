import { ArrowRight, Play } from 'lucide-react'
import { PlatformStepCard } from '@/features/marketing/components/cards/PlatformStepCard'
import {
  PLATFORM_BADGE,
  PLATFORM_LEAD,
  PLATFORM_STEPS,
  PLATFORM_TITLE_GRADIENT,
  PLATFORM_TITLE_PREFIX,
} from '@/features/marketing/constants/platform'
import { Container } from '@/shared/components/ui/Container'

export function PlatformSection() {
  return (
    <section className="platform" id="platform">
      <Container wide>
        <div className="platform__header">
          <p className="platform__badge">{PLATFORM_BADGE}</p>

          <h2 className="platform__title">
            {PLATFORM_TITLE_PREFIX}{' '}
            <span className="platform__gradient">{PLATFORM_TITLE_GRADIENT}</span>
          </h2>

          <p className="platform__lead">{PLATFORM_LEAD}</p>

          <div className="platform__actions">
            <a href="#contact" className="platform__btn platform__btn--primary">
              Start building now
              <ArrowRight size={16} strokeWidth={2.25} aria-hidden />
            </a>
            <a href="#features" className="platform__btn platform__btn--secondary">
              <Play size={15} strokeWidth={2.25} aria-hidden />
              See how it works
            </a>
          </div>
        </div>

        <div className="platform__steps">
          {PLATFORM_STEPS.map((step) => (
            <PlatformStepCard key={step.id} {...step} />
          ))}
        </div>
      </Container>
    </section>
  )
}

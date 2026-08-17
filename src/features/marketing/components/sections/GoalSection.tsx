import { ArrowRight } from 'lucide-react'
import { MissionTimeline } from '@/features/marketing/components/cards/MissionTimeline'
import {
  MISSION_EYEBROW,
  MISSION_LEAD,
  MISSION_TITLE_GRADIENT,
  MISSION_TITLE_PREFIX,
} from '@/features/marketing/constants/goal'
import { Container } from '@/shared/components/ui/Container'

export function GoalSection() {
  return (
    <section className="mission" id="about">
      <span className="mission__blob mission__blob--tl" aria-hidden />
      <span className="mission__blob mission__blob--br" aria-hidden />

      <span
        className="deco mission__deco"
        style={{ top: '40px', left: '48px', width: '110px', height: '88px' }}
        aria-hidden
      />
      <span
        className="deco mission__deco"
        style={{ bottom: '48px', right: '32px', width: '96px', height: '120px' }}
        aria-hidden
      />

      <Container>
        <div className="mission__grid">
          <div className="mission__copy">
            <p className="mission__eyebrow">{MISSION_EYEBROW}</p>
            <h2 className="mission__title">
              {MISSION_TITLE_PREFIX}{' '}
              <span className="mission__gradient">{MISSION_TITLE_GRADIENT}</span>
            </h2>
            <p className="mission__lead">{MISSION_LEAD}</p>
            <div className="mission__actions">
              <a href="#contact" className="mission__btn mission__btn--primary">
                About Us
                <ArrowRight size={16} strokeWidth={2.25} aria-hidden />
              </a>
            </div>
          </div>

          <MissionTimeline />
        </div>
      </Container>
    </section>
  )
}

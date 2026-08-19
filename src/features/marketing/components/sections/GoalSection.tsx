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
    <section
      className="relative overflow-hidden bg-[#f9fafb] bg-mission-grid bg-size-mission-grid py-section-y"
      id="about"
    >
      <span
        className="pointer-events-none absolute -top-[100px] -left-20 size-[300px] rounded-full bg-[radial-gradient(circle_at_center,rgba(244,241,255,0.55)_0%,rgba(124,58,237,0.05)_55%,transparent_72%)] blur-[48px] animate-mission-blob"
        aria-hidden
      />
      <span
        className="pointer-events-none absolute -right-[60px] -bottom-20 size-[280px] rounded-full bg-[radial-gradient(circle_at_center,rgba(236,72,153,0.07)_0%,rgba(244,241,255,0.35)_50%,transparent_70%)] blur-[48px] animate-mission-blob [animation-delay:-5s]"
        aria-hidden
      />

      <span
        className="pointer-events-none absolute top-10 left-12 z-[1] h-[88px] w-[110px] rounded-[18px] border-[1.5px] border-[rgba(230,75,180,0.5)] opacity-[0.65] max-960:hidden max-560:hidden"
        aria-hidden
      />
      <span
        className="pointer-events-none absolute right-8 bottom-12 z-[1] h-[120px] w-[96px] rounded-[18px] border-[1.5px] border-[rgba(230,75,180,0.5)] opacity-[0.65] max-960:hidden max-560:hidden"
        aria-hidden
      />

      <Container className="relative z-[2]">
        <div className="grid grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] items-center gap-y-16 gap-x-20 max-1100:gap-y-12 max-1100:gap-x-14 max-960:grid-cols-1 max-960:gap-12">
          <div>
            <p className="mb-6 flex items-center gap-3 text-[11px] font-semibold tracking-[0.16em] text-[#7c3aed] uppercase before:h-[1.5px] before:w-8 before:shrink-0 before:rounded-[1px] before:bg-[#7c3aed] before:content-[''] max-560:before:w-6">
              {MISSION_EYEBROW}
            </p>
            <h2 className="m-0 max-w-[540px] text-[clamp(32px,4vw,46px)] font-semibold leading-[1.12] tracking-[-0.03em] text-ink max-960:max-w-none max-640:text-[clamp(28px,7vw,38px)]">
              {MISSION_TITLE_PREFIX}{' '}
              <span className="bg-mission-grad bg-clip-text text-transparent">
                {MISSION_TITLE_GRADIENT}
              </span>
            </h2>
            <p className="mt-6 mb-0 max-w-[480px] text-[16px] leading-[1.65] text-muted max-960:max-w-none">
              {MISSION_LEAD}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3 max-640:flex-col max-640:items-stretch">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border-none bg-mission-grad px-[22px] py-3 text-[14px] leading-none font-semibold text-white no-underline shadow-[0_4px_16px_rgba(124,58,237,0.22)] transition-[filter_0.2s,background-color_0.2s,border-color_0.2s] hover:brightness-[0.97] max-640:justify-center"
              >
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

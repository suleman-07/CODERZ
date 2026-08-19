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
    <section className="relative overflow-hidden bg-white pt-8 pb-section-y" id="platform">
      <Container wide className="relative z-[2]">
        <div className="mx-auto block max-w-[720px] p-0 text-center">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#e9e0ff] bg-[#f4f1ff] py-1.5 pr-[14px] pl-2.5 text-[11px] font-semibold tracking-[0.1em] text-brand uppercase before:size-2 before:shrink-0 before:rounded-[2px] before:bg-brand before:content-[''] max-380:text-[10px]">
            {PLATFORM_BADGE}
          </p>

          <h2 className="mx-auto max-w-[680px] text-[clamp(32px,4vw,48px)] font-semibold leading-[1.12] tracking-[-0.03em] text-ink max-640:text-[clamp(28px,7vw,36px)]">
            {PLATFORM_TITLE_PREFIX}{' '}
            <span className="bg-brand-grad bg-clip-text text-transparent">
              {PLATFORM_TITLE_GRADIENT}
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-[580px] text-[16px] leading-[1.65] text-muted">
            {PLATFORM_LEAD}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 max-640:flex-col max-640:items-stretch max-560:flex-col max-560:items-stretch">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border-none bg-brand-grad px-[22px] py-3 text-[14px] leading-none font-semibold text-white shadow-[0_4px_16px_rgba(109,75,240,0.22)] transition-[filter_0.2s,background-color_0.2s,border-color_0.2s] hover:brightness-[0.97] max-640:justify-center"
            >
              Start building now
              <ArrowRight size={16} strokeWidth={2.25} aria-hidden />
            </a>
            <a
              href="#features"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-white px-[22px] py-3 text-[14px] leading-none font-semibold text-ink transition-[filter_0.2s,background-color_0.2s,border-color_0.2s] hover:border-[#cbd5e1] hover:bg-soft max-640:justify-center"
            >
              <Play size={15} strokeWidth={2.25} aria-hidden />
              See how it works
            </a>
          </div>
        </div>

        <div className="mt-[72px] grid grid-cols-3 items-stretch gap-8 max-1100:gap-5 max-960:mx-auto max-960:mt-12 max-960:max-w-[520px] max-960:grid-cols-1 max-960:gap-8">
          {PLATFORM_STEPS.map((step) => (
            <PlatformStepCard key={step.id} {...step} />
          ))}
        </div>
      </Container>
    </section>
  )
}

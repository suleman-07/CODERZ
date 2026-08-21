import { Button } from '@/shared/components/ui/Button'
import { Container } from '@/shared/components/ui/Container'

interface CompareHeroProps {
  eyebrow: string
  title: string
  subtitle: string
  ctaLabel: string
  ctaHref: string
}

function HeroVisual() {
  return (
    <div
      className="relative isolate min-h-[300px] overflow-hidden rounded-[22px] border border-line bg-[radial-gradient(120%_90%_at_50%_100%,#d8ccfb_0%,#f4f1ff_38%,#fafbfd_72%)] shadow-preview max-960:min-h-[240px] max-560:min-h-[200px]"
      aria-hidden
    >
      <div className="absolute inset-x-0 bottom-0 h-[42%] bg-[linear-gradient(180deg,transparent_0%,rgba(14,27,61,0.06)_100%)]" />
      <div className="absolute bottom-0 left-1/2 h-[55%] w-[120%] -translate-x-1/2 rounded-[100%] bg-[radial-gradient(ellipse_at_center,rgba(109,75,240,0.18)_0%,transparent_70%)]" />

      <div className="absolute top-[18%] left-[14%] flex size-[68px] items-center justify-center rounded-[18px] bg-white shadow-[0_12px_40px_rgba(16,24,40,0.12)] max-560:left-[10%] max-560:size-[54px] max-560:rounded-[14px]">
        <span className="grid size-9 place-items-center rounded-[11px] bg-brand text-[16px] font-bold text-white max-560:size-7 max-560:text-[13px]">
          ⁂
        </span>
      </div>

      <div className="absolute top-[28%] right-[16%] flex size-[68px] items-center justify-center rounded-[18px] bg-white shadow-[0_12px_40px_rgba(16,24,40,0.12)] max-560:right-[10%] max-560:size-[54px] max-560:rounded-[14px]">
        <span className="text-[20px] font-semibold tracking-[-0.04em] text-ink max-560:text-[16px]">
          GPT
        </span>
      </div>

      <div className="absolute top-[46%] left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/80 bg-white/90 px-3 py-1.5 text-[11px] font-semibold text-muted shadow-[0_8px_24px_rgba(16,24,40,0.08)] backdrop-blur-sm">
        <span className="size-1.5 rounded-full bg-brand" />
        Database + deploy included
      </div>

      <div className="absolute right-[22%] bottom-[18%] h-14 w-22 rounded-[12px] border border-white/70 bg-white/70 shadow-card backdrop-blur-sm max-560:hidden" />
      <div className="absolute bottom-[14%] left-[18%] h-11 w-[72px] rounded-[10px] border border-white/70 bg-white/55 shadow-card backdrop-blur-sm max-560:hidden" />
    </div>
  )
}

export function CompareHero({
  eyebrow,
  title,
  subtitle,
  ctaLabel,
  ctaHref,
}: CompareHeroProps) {
  return (
    <section className="pt-12 pb-10 max-960:pt-10 max-960:pb-8 max-560:pt-8 max-560:pb-7">
      <Container wide>
        <div className="grid grid-cols-2 items-center gap-10 max-960:grid-cols-1 max-960:gap-7">
          <div className="max-960:text-center">
            <p className="mb-3 text-[12px] font-[650] tracking-[0.07em] text-muted uppercase">
              {eyebrow}
            </p>
            <h1 className="max-w-[480px] text-[clamp(30px,3.8vw,40px)] font-semibold leading-[1.18] tracking-[-0.028em] text-ink max-960:mx-auto max-640:text-[clamp(26px,6.5vw,32px)]">
              {title}
            </h1>
            <p className="mt-4 max-w-[440px] text-[15px] leading-[1.7] text-body max-960:mx-auto">
              {subtitle}
            </p>
            <div className="mt-7 max-960:flex max-960:justify-center">
              <Button variant="primary" href={ctaHref}>
                {ctaLabel}
              </Button>
            </div>
          </div>
          <HeroVisual />
        </div>
      </Container>
    </section>
  )
}

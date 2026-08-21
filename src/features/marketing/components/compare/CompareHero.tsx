import { CompareCompetitorLogo } from '@/features/marketing/components/compare/CompareCompetitorLogo'
import type { CompareCompetitorId } from '@/features/marketing/components/compare/CompareCompetitorLogo'
import { Button } from '@/shared/components/ui/Button'
import { Container } from '@/shared/components/ui/Container'

interface CompareHeroProps {
  eyebrow: string
  title: string
  subtitle: string
  ctaLabel: string
  ctaHref: string
  competitorId?: CompareCompetitorId
}

function HeroVisual({ competitorId = 'chatgpt' }: { competitorId?: CompareCompetitorId }) {
  return (
    <div
      className="relative isolate min-h-[340px] overflow-hidden rounded-[22px] border border-line bg-[radial-gradient(120%_90%_at_50%_100%,#d8ccfb_0%,#f4f1ff_38%,#fafbfd_72%)] shadow-preview max-960:min-h-[280px] max-560:min-h-[240px]"
      aria-hidden
    >
      <div className="absolute inset-x-0 bottom-0 h-[42%] bg-[linear-gradient(180deg,transparent_0%,rgba(14,27,61,0.06)_100%)]" />
      <div className="absolute bottom-0 left-1/2 h-[55%] w-[120%] -translate-x-1/2 rounded-[100%] bg-[radial-gradient(ellipse_at_center,rgba(109,75,240,0.18)_0%,transparent_70%)]" />

      {/* Coderz mark */}
      <div className="absolute top-[12%] left-[10%] z-10 flex size-[64px] items-center justify-center rounded-[18px] bg-white shadow-[0_12px_40px_rgba(16,24,40,0.12)] animate-compare-in max-560:left-[6%] max-560:size-[50px] max-560:rounded-[14px]">
        <span className="grid size-9 place-items-center rounded-[11px] bg-brand text-[16px] font-bold text-white max-560:size-7 max-560:text-[13px]">
          ⁂
        </span>
      </div>

      {/* Competitor mark */}
      <div className="absolute top-[16%] right-[10%] z-10 flex size-[64px] items-center justify-center rounded-[18px] bg-white shadow-[0_12px_40px_rgba(16,24,40,0.12)] animate-compare-in-2 max-560:right-[6%] max-560:size-[50px] max-560:rounded-[14px]">
        <CompareCompetitorLogo id={competitorId} />
      </div>

      {/* Live badge */}
      <div className="absolute top-[38%] left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/80 bg-white/95 px-3 py-1.5 text-[11px] font-semibold text-muted shadow-[0_8px_24px_rgba(16,24,40,0.08)] backdrop-blur-sm animate-compare-badge-in max-560:top-[34%]">
        <span className="size-1.5 rounded-full bg-brand" />
        Live product UI
      </div>

      {/* Mini UI preview — app shell */}
      <div className="absolute right-[8%] bottom-[10%] z-10 w-[168px] overflow-hidden rounded-[14px] border border-white/80 bg-white/95 shadow-[0_14px_36px_rgba(16,24,40,0.12)] backdrop-blur-sm animate-compare-in-4 max-560:right-[5%] max-560:w-[132px]">
        <div className="flex items-center gap-1 border-b border-line px-2.5 py-1.5">
          <span className="size-1.5 rounded-full bg-[#f04438]" />
          <span className="size-1.5 rounded-full bg-[#f79009]" />
          <span className="size-1.5 rounded-full bg-[#12b76a]" />
          <span className="ml-1 truncate text-[8px] font-medium text-faint">app.coderz</span>
        </div>
        <div className="space-y-1.5 p-2.5">
          <div className="flex items-center justify-between">
            <div className="h-1.5 w-10 rounded-full bg-[#d0d5dd]" />
            <span className="rounded-full bg-[#ecfdf3] px-1.5 py-0.5 text-[7px] font-bold text-[#027a48]">
              Live
            </span>
          </div>
          <div className="grid grid-cols-2 gap-1">
            <div className="rounded-[7px] bg-soft px-1.5 py-1.5">
              <div className="text-[7px] text-muted">Users</div>
              <div className="text-[11px] font-semibold tabular-nums text-ink">2.4k</div>
            </div>
            <div className="rounded-[7px] bg-soft px-1.5 py-1.5">
              <div className="text-[7px] text-muted">MRR</div>
              <div className="text-[11px] font-semibold tabular-nums text-ink">$18k</div>
            </div>
          </div>
          <div className="h-6 rounded-[7px] bg-[linear-gradient(135deg,#f4f1ff_0%,#fff_55%,#fdf2f8_100%)]" />
          <div className="h-5 rounded-full bg-brand-grad" />
        </div>
      </div>

      {/* Mini code panel */}
      <div className="absolute bottom-[12%] left-[7%] z-10 w-[148px] overflow-hidden rounded-[12px] border border-white/80 bg-[#0f172a]/95 shadow-[0_14px_36px_rgba(16,24,40,0.14)] backdrop-blur-sm animate-compare-in-3 max-560:left-[4%] max-560:w-[118px]">
        <div className="flex items-center justify-between border-b border-white/10 px-2.5 py-1.5">
          <span className="text-[8px] font-medium text-[#94a3b8]">api/projects.ts</span>
          <span className="text-[7px] font-semibold text-[#6ee7b7]">OK</span>
        </div>
        <pre className="px-2.5 py-2 font-mono text-[7.5px] leading-[1.5] text-[#e2e8f0] max-560:text-[7px]">
          <code>
            <span className="text-[#c084fc]">const</span>
            <span className="text-white"> data </span>
            <span className="text-[#c084fc]">= await</span>
            {'\n'}
            <span className="text-[#67e8f9]">  db</span>
            <span className="text-white">.findMany()</span>
            {'\n'}
            <span className="text-[#c084fc]">return</span>
            <span className="text-white"> data</span>
          </code>
        </pre>
      </div>

      {/* Stack chips */}
      <div className="absolute top-[52%] left-[28%] z-10 hidden items-center gap-1.5 animate-compare-chips-in sm:flex max-560:hidden">
        {['UI', 'API', 'DB'].map((layer) => (
          <span
            key={layer}
            className="rounded-full border border-white/80 bg-white/90 px-2 py-0.5 text-[9px] font-semibold text-ink shadow-[0_4px_14px_rgba(16,24,40,0.08)] backdrop-blur-sm"
          >
            {layer}
          </span>
        ))}
      </div>
    </div>
  )
}

export function CompareHero({
  eyebrow,
  title,
  subtitle,
  ctaLabel,
  ctaHref,
  competitorId,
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
          <HeroVisual competitorId={competitorId} />
        </div>
      </Container>
    </section>
  )
}

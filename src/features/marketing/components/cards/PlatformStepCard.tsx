import type { PlatformStep } from '@/features/marketing/constants/platform'

function PromptVisual() {
  return (
    <div className="w-[88%] max-w-[280px] rounded-2xl border border-line bg-white px-4 pt-[18px] pb-3 shadow-[0_20px_48px_rgba(16,24,40,0.08)]">
      <p className="m-0 text-[12px] leading-[1.55] text-body">
        Build a customer testimonial wall of love for Flokana. Find all the amazing
        feedback on X, LinkedIn, YouTube and more.
      </p>
      <div className="mt-[14px] flex items-center justify-between border-t border-line pt-3">
        <span className="inline-flex items-center gap-2.5 text-[16px] font-medium text-faint" aria-hidden>
          <span>+</span>
          <span className="size-[14px] rounded-[4px] border-[1.5px] border-[#d0d5dd]" />
        </span>
        <span
          className="grid size-[30px] place-items-center rounded-full bg-brand-grad text-[14px] font-bold text-white"
          aria-hidden
        >
          ↑
        </span>
      </div>
    </div>
  )
}

function BuildVisual() {
  return (
    <div className="w-[94%] max-w-[300px] overflow-hidden rounded-2xl border border-line bg-white p-2.5 shadow-[0_20px_48px_rgba(16,24,40,0.08)] max-560:max-w-none">
      <img
        src="/images/wall-of-love.png"
        alt="Wall of Love — customer testimonials for Flokana"
        className="block h-[230px] w-full rounded-[10px] object-cover object-top max-560:h-[200px]"
        loading="lazy"
      />
    </div>
  )
}

function LaunchVisual() {
  return (
    <div className="w-[88%] max-w-[280px] rounded-2xl border border-line bg-white p-4 shadow-[0_20px_48px_rgba(16,24,40,0.08)]">
      <div className="mb-[14px] grid grid-cols-2 gap-3">
        <div>
          <span className="block text-[10px] font-semibold tracking-[0.04em] text-muted uppercase">
            Page views
          </span>
          <strong className="mt-1 block text-[18px] font-semibold tracking-[-0.02em] text-ink">
            982 <em className="text-[11px] font-semibold not-italic text-[#12b76a]">↑ 129%</em>
          </strong>
        </div>
        <div>
          <span className="block text-[10px] font-semibold tracking-[0.04em] text-muted uppercase">
            Visits
          </span>
          <strong className="mt-1 block text-[18px] font-semibold tracking-[-0.02em] text-ink">
            201 <em className="text-[11px] font-semibold not-italic text-[#12b76a]">↑ 108%</em>
          </strong>
        </div>
      </div>
      <div className="h-[72px] overflow-hidden rounded-[10px] bg-[linear-gradient(180deg,#fafbff_0%,#f4f6ff_100%)]">
        <svg className="block h-full w-full" viewBox="0 0 200 60" preserveAspectRatio="none">
          <defs>
            <linearGradient id="launchChartFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(109, 75, 240, 0.15)" />
              <stop offset="100%" stopColor="rgba(109, 75, 240, 0)" />
            </linearGradient>
          </defs>
          <path
            d="M0 48 L24 42 L48 44 L72 34 L96 36 L120 24 L144 20 L168 14 L200 8 L200 60 L0 60 Z"
            fill="url(#launchChartFill)"
          />
          <path
            d="M0 48 L24 42 L48 44 L72 34 L96 36 L120 24 L144 20 L168 14 L200 8"
            fill="none"
            stroke="#6D4BF0"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  )
}

const VISUALS = {
  prompt: PromptVisual,
  build: BuildVisual,
  launch: LaunchVisual,
} as const

export function PlatformStepCard({ id, number, title, description }: PlatformStep) {
  const Visual = VISUALS[id]

  return (
    <article className="flex h-full min-w-0 flex-col">
      <div className="relative mb-7 flex h-[200px] min-h-[230px] flex-auto items-center justify-center overflow-hidden rounded-[24px] border border-[#eef2f6] bg-[#f8fafc] px-5 py-7 max-960:h-auto max-960:min-h-[280px] max-560:min-h-[240px] max-560:rounded-[18px] max-560:px-[14px] max-560:py-5">
        <Visual />
      </div>
      <div className="shrink-0 text-left">
        <h3 className="m-0 text-[18px] font-semibold tracking-[-0.02em] text-ink">
          {number}. {title}
        </h3>
        <p className="mt-2.5 mb-0 text-[15px] leading-[1.6] text-muted">{description}</p>
      </div>
    </article>
  )
}

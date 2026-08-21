import type { PlatformStep } from '@/features/marketing/constants/platform'

function PromptVisual() {
  return (
    <div className="platform-step__scene platform-step__scene--prompt">
      <p className="ps-prompt__text">
        Build a customer testimonial wall of love for Flokana. Find all the amazing
        feedback on X, LinkedIn, YouTube and more.
      </p>
      <div className="ps-prompt__bar">
        <span className="ps-prompt__tools" aria-hidden>
          <span>+</span>
          <span className="ps-prompt__plug" />
        </span>
        <span className="ps-prompt__send" aria-hidden>
          ↑
        </span>
      </div>
    </div>
  )
}

function BuildVisual() {
  return (
    <div className="platform-step__scene platform-step__scene--build">
      <img
        src="/images/wall-of-love.png"
        alt="Wall of Love — customer testimonials for Flokana"
        className="ps-build__image"
        loading="lazy"
      />
    </div>
  )
}

function LaunchVisual() {
  return (
    <div className="platform-step__scene platform-step__scene--launch">
      <div className="ps-launch__stats">
        <div>
          <span className="ps-launch__label">Page views</span>
          <strong>
            982 <em>↑ 129%</em>
          </strong>
        </div>
        <div>
          <span className="ps-launch__label">Visits</span>
          <strong>
            201 <em>↑ 108%</em>
          </strong>
        </div>
      </div>
      <div className="ps-launch__chart">
        <svg viewBox="0 0 200 60" preserveAspectRatio="none">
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
    <article className="platform-step">
      <div className="platform-step__visual">
        <Visual />
      </div>
      <div className="platform-step__content">
        <h3 className="platform-step__title">
          {number}. {title}
        </h3>
        <p className="platform-step__desc">{description}</p>
      </div>
    </article>
  )
}

import { Container } from '@/shared/components/ui/Container'

interface SideCard {
  title: string
  description: string
  points: string[]
}

interface CompareSideBySideProps {
  title: string
  left: SideCard
  right: SideCard
}

function SideCardView({
  card,
  emphasized,
}: {
  card: SideCard
  emphasized?: boolean
}) {
  return (
    <article
      className={
        emphasized
          ? 'rounded-[20px] border border-[rgba(109,75,240,0.22)] bg-white px-7 py-8 shadow-card transition-[transform_0.2s_ease,box-shadow_0.2s_ease] hover:-translate-y-0.5 hover:shadow-card-hover max-560:px-5 max-560:py-6'
          : 'rounded-[20px] border border-line bg-white px-7 py-8 shadow-[0_1px_2px_rgba(16,24,40,0.04)] transition-[transform_0.2s_ease,box-shadow_0.2s_ease] hover:-translate-y-0.5 hover:shadow-card max-560:px-5 max-560:py-6'
      }
    >
      <h3 className="text-[18px] font-semibold tracking-[-0.02em] text-ink">{card.title}</h3>
      <p className="mt-3 text-[14px] leading-[1.65] text-body">{card.description}</p>
      <ul className="mt-6 space-y-3">
        {card.points.map((point) => (
          <li key={point} className="flex gap-3 text-[13.5px] leading-[1.55] text-body">
            <span
              className={
                emphasized
                  ? 'mt-2 size-1.5 shrink-0 rounded-full bg-brand'
                  : 'mt-2 size-1.5 shrink-0 rounded-full bg-faint'
              }
              aria-hidden
            />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </article>
  )
}

export function CompareSideBySide({ title, left, right }: CompareSideBySideProps) {
  return (
    <section className="py-section-y" aria-labelledby="compare-sides-title">
      <Container>
        <h2
          id="compare-sides-title"
          className="mx-auto max-w-[640px] text-center text-[clamp(24px,3vw,32px)] font-semibold leading-[1.25] tracking-[-0.025em] text-ink max-640:text-[clamp(22px,5vw,26px)]"
        >
          {title}
        </h2>

        <div className="mt-10 grid grid-cols-2 gap-5 max-640:grid-cols-1 max-640:gap-4">
          <SideCardView card={left} emphasized />
          <SideCardView card={right} />
        </div>
      </Container>
    </section>
  )
}

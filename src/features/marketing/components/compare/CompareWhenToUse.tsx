import { Container } from '@/shared/components/ui/Container'

interface WhenColumn {
  title: string
  points: string[]
}

interface CompareWhenToUseProps {
  title: string
  chatgpt: WhenColumn
  coderz: WhenColumn
}

export function CompareWhenToUse({ title, chatgpt, coderz }: CompareWhenToUseProps) {
  return (
    <section className="bg-soft py-section-y" aria-labelledby="compare-when-title">
      <Container>
        <h2
          id="compare-when-title"
          className="mx-auto max-w-[520px] text-center text-[clamp(24px,3vw,32px)] font-semibold leading-[1.25] tracking-[-0.025em] text-ink max-640:text-[clamp(22px,5vw,26px)]"
        >
          {title}
        </h2>

        <div className="mt-9 grid grid-cols-2 gap-5 max-640:grid-cols-1">
          <article className="rounded-[18px] bg-navy px-6 py-7 text-white max-560:px-5 max-560:py-6">
            <h3 className="text-[17px] font-semibold tracking-[-0.015em]">{chatgpt.title}</h3>
            <ul className="mt-5 space-y-3">
              {chatgpt.points.map((point) => (
                <li key={point} className="flex gap-3 text-[14px] leading-[1.55] text-white/85">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-white/55" aria-hidden />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-[18px] border border-line bg-white px-6 py-7 shadow-[0_1px_2px_rgba(16,24,40,0.04)] max-560:px-5 max-560:py-6">
            <h3 className="text-[17px] font-semibold tracking-[-0.015em] text-ink">
              {coderz.title}
            </h3>
            <ul className="mt-5 space-y-3">
              {coderz.points.map((point) => (
                <li key={point} className="flex gap-3 text-[14px] leading-[1.55] text-body">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand" aria-hidden />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </Container>
    </section>
  )
}

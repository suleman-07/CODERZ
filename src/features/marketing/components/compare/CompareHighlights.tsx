import { CompareHighlightVisual } from '@/features/marketing/components/compare/CompareHighlightVisual'
import type { HighlightVisual } from '@/features/marketing/constants/compareVsChatgpt'
import { Button } from '@/shared/components/ui/Button'
import { Container } from '@/shared/components/ui/Container'
import { cn } from '@/shared/lib/cn'

export interface CompareHighlightItem {
  id: string
  title: string
  description: string
  ctaLabel: string
  ctaHref: string
  visual: HighlightVisual
}

interface CompareHighlightsProps {
  eyebrow?: string
  items: CompareHighlightItem[]
}

export function CompareHighlights({
  eyebrow = 'Built for shipping software',
  items,
}: CompareHighlightsProps) {
  return (
    <section
      className="border-y border-line bg-white py-section-y"
      aria-labelledby="compare-highlights-title"
    >
      <Container wide>
        <p
          id="compare-highlights-title"
          className="mb-10 text-center text-[12px] font-[650] tracking-[0.07em] text-muted uppercase"
        >
          {eyebrow}
        </p>

        <div className="flex flex-col gap-14 max-560:gap-11">
          {items.map((item, index) => {
            const visualFirst = index % 2 === 0
            return (
              <article
                key={item.id}
                id={item.id}
                className="grid grid-cols-2 items-center gap-10 max-960:grid-cols-1 max-960:gap-5"
              >
                <div className={cn(visualFirst ? 'order-1' : 'order-2 max-960:order-1')}>
                  <CompareHighlightVisual type={item.visual} />
                </div>
                <div className={cn(visualFirst ? 'order-2' : 'order-1 max-960:order-2')}>
                  <h3 className="max-w-[400px] text-[clamp(20px,2.4vw,26px)] font-semibold leading-[1.3] tracking-[-0.02em] text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-[420px] text-[14.5px] leading-[1.7] text-body">
                    {item.description}
                  </p>
                  <Button variant="light" href={item.ctaHref} className="mt-5">
                    {item.ctaLabel}
                  </Button>
                </div>
              </article>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

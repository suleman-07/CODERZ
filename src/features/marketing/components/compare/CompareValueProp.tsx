import type { LucideIcon } from 'lucide-react'
import { Container } from '@/shared/components/ui/Container'

interface ValueItem {
  icon: LucideIcon
  title: string
  description: string
}

interface CompareValuePropProps {
  title: string
  items: ValueItem[]
}

export function CompareValueProp({ title, items }: CompareValuePropProps) {
  return (
    <section className="py-section-y" aria-labelledby="compare-value-title">
      <Container>
        <h2
          id="compare-value-title"
          className="mx-auto max-w-[640px] text-center text-[clamp(24px,3vw,32px)] font-semibold leading-[1.25] tracking-[-0.025em] text-ink max-640:text-[clamp(22px,5vw,26px)]"
        >
          {title}
        </h2>

        <div className="mt-10 grid grid-cols-2 gap-x-9 gap-y-9 max-640:grid-cols-1 max-640:gap-7">
          {items.map((item) => {
            const Icon = item.icon
            return (
              <article key={item.title} className="flex gap-3.5">
                <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-[11px] border border-line bg-white text-brand shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
                  <Icon size={16} strokeWidth={2} aria-hidden />
                </span>
                <div>
                  <h3 className="text-[15px] font-semibold tracking-[-0.01em] text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.65] text-body">
                    {item.description}
                  </p>
                </div>
              </article>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

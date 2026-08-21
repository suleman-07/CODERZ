import { useState } from 'react'

import { Container } from '@/shared/components/ui/Container'
import { cn } from '@/shared/lib/cn'

export interface CompareFaqItem {
  question: string
  answer: string
}

interface CompareFaqProps {
  title?: string
  items: CompareFaqItem[]
}

export function CompareFaq({
  title = 'Frequently asked questions',
  items,
}: CompareFaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="border-t border-line bg-white py-section-y" aria-labelledby="compare-faq-title">
      <Container>
        <h2
          id="compare-faq-title"
          className="mx-auto max-w-[520px] text-center text-[clamp(24px,3vw,32px)] font-semibold leading-[1.25] tracking-[-0.025em] text-ink max-640:text-[clamp(22px,5vw,26px)]"
        >
          {title}
        </h2>

        <div className="mx-auto mt-10 max-w-[720px]">
          {items.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <div key={faq.question} className="border-b border-line">
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 border-none bg-transparent px-1 py-[22px] text-left text-[15px] font-medium text-ink transition-colors duration-150 hover:text-brand max-560:px-0 max-560:py-[18px] max-560:text-[14px]"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                >
                  {faq.question}
                  <span
                    className={cn(
                      'shrink-0 text-[20px] font-light text-faint transition-all duration-[250ms]',
                      isOpen && 'rotate-45 text-brand',
                    )}
                    aria-hidden
                  >
                    +
                  </span>
                </button>
                <div
                  className={cn(
                    'overflow-hidden text-[13.5px] leading-[1.7] text-body transition-[max-height_0.3s_ease]',
                    isOpen ? 'max-h-[280px] pb-[22px]' : 'max-h-0',
                  )}
                >
                  {faq.answer}
                </div>
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

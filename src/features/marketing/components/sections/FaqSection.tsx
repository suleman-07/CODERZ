import { useState } from 'react'
import { FAQS } from '@/features/marketing/constants/faqs'
import { Container } from '@/shared/components/ui/Container'
import { cn } from '@/shared/lib/cn'

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const handleToggle = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index))
  }

  return (
    <section className="py-section-y text-center">
      <Container>
        <div className="mb-[14px] text-center text-[13px] font-semibold text-brand">
          FAQs
        </div>
        <h2 className="text-[clamp(24px,3vw,32px)] font-semibold tracking-[-0.02em] max-640:text-[clamp(22px,5.5vw,28px)]">
          Frequently asked questions
        </h2>
        <p className="mt-2.5 text-[13.5px] text-muted">
          Explore answer to common questions
        </p>

        <div className="mx-auto mt-10 max-w-[720px] text-left">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <div key={faq.question} className="border-b border-line">
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 border-none bg-transparent px-1 py-[22px] text-left text-[15px] font-medium text-ink max-560:px-0 max-560:py-[18px] max-560:text-[14px]"
                  onClick={() => handleToggle(index)}
                  aria-expanded={isOpen}
                >
                  {faq.question}
                  <span
                    className={cn(
                      'shrink-0 text-[20px] font-light text-faint transition-all duration-[250ms]',
                      isOpen && 'rotate-45 text-brand',
                    )}
                  >
                    +
                  </span>
                </button>
                <div
                  className={cn(
                    'overflow-hidden text-[13.5px] leading-[1.7] text-body transition-[max-height_0.3s_ease]',
                    isOpen ? 'max-h-[200px] pb-[22px]' : 'max-h-0',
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

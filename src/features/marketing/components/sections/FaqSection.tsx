import { useState } from 'react'
import { FAQS } from '@/features/marketing/constants/faqs'
import { Container } from '@/shared/components/ui/Container'

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const handleToggle = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index))
  }

  return (
    <section className="section faq">
      <Container>
        <div className="eyebrow" style={{ textAlign: 'center' }}>
          FAQs
        </div>
        <h2>Frequently asked questions</h2>
        <p className="sub">Explore answer to common questions</p>

        <div className="faq-list">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <div key={faq.question} className={`faq-item${isOpen ? ' open' : ''}`}>
                <button
                  type="button"
                  className="faq-q"
                  onClick={() => handleToggle(index)}
                  aria-expanded={isOpen}
                >
                  {faq.question}
                  <span className="x">+</span>
                </button>
                <div className="faq-a">{faq.answer}</div>
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

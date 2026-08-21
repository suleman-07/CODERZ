import { Button } from '@/shared/components/ui/Button'

export function HeroSection() {
  return (
    <section className="hero">
      <span className="badge">Next-Gen Automation</span>
      <h1>
        The only platform powered
        <br />
        by <span className="grad">advanced AI</span>
      </h1>
      <p>Make data-driven decisions with AI insights.</p>
      <div className="hero-actions">
        <Button variant="primary">Request demo</Button>
        <Button variant="light">Chat with Us</Button>
      </div>
    </section>
  )
}

import { Button } from '@/shared/components/ui/Button'

export function CtaSection() {
  return (
    <div className="cta-wrap" id="contact">
      <section className="cta">
        <h2>
          Get Ready to get started?
          <br />
          What can be said can be solved.
        </h2>
        <Button variant="default">Request Demo</Button>
        <div className="fine">*no credit card required</div>
        <div className="cta-rings">
          <span />
          <span />
          <span />
        </div>
      </section>
    </div>
  )
}

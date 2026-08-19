import { Container } from '@/shared/components/ui/Container'

export function TeamSection() {
  return (
    <div className="rounded-[0_0_50%_50%/0_0_60px_60px] bg-white pb-section-y max-960:rounded-[0_0_40px_40px/0_0_48px_48px] max-560:rounded-[0_0_28px_28px/0_0_32px_32px]">
      <section className="py-section-y pb-0">
        <Container>
          <div className="mb-[14px] text-[13px] font-semibold text-brand">Our Team</div>
          <h2 className="max-w-[620px] text-[clamp(24px,3.2vw,34px)] font-semibold leading-[1.3] tracking-[-0.02em] max-640:text-[clamp(22px,5.5vw,28px)]">
            Agent-Based Process Automation: The Key to the Future for Large
            Enterprises
          </h2>
          <p className="mt-[18px] max-w-[720px] text-[13.5px] leading-[1.7] text-body">
            The future of work is here. Agent-Based Process Automation is
            revolutionizing industries by automating complex tasks and unlocking
            new levels of efficiency. As businesses grapple with increasing
            complexity, APA offers a powerful solution to streamline operations
            and drive innovation.
          </p>
        </Container>

        <Container wide>
          <div className="mt-12 grid grid-cols-[1fr_1.4fr_1fr] gap-5 p-0 max-960:grid-cols-1">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[4px] bg-[linear-gradient(160deg,#d7cfc4_0%,#b9afa2_45%,#8e867b_100%)] after:absolute after:inset-0 after:bg-[radial-gradient(ellipse_at_50%_35%,rgba(255,255,255,0.25),transparent_60%)] after:content-[''] max-960:aspect-[4/3]" />
            <div className="relative aspect-[5/4] self-center overflow-hidden rounded-[4px] bg-[linear-gradient(160deg,#cfc8be_0%,#a99f92_50%,#7c7266_100%)] after:absolute after:inset-0 after:bg-[radial-gradient(ellipse_at_50%_35%,rgba(255,255,255,0.25),transparent_60%)] after:content-[''] max-960:aspect-[4/3]" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[4px] bg-[linear-gradient(160deg,#d7cfc4_0%,#b9afa2_45%,#8e867b_100%)] after:absolute after:inset-0 after:bg-[radial-gradient(ellipse_at_50%_35%,rgba(255,255,255,0.25),transparent_60%)] after:content-[''] max-960:aspect-[4/3]" />
          </div>
        </Container>
      </section>
    </div>
  )
}

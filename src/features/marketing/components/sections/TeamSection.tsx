import { Container } from '@/shared/components/ui/Container'

export function TeamSection() {
  return (
    <div className="team-wrap">
      <section className="section team" style={{ paddingBottom: 0 }}>
        <Container>
          <div className="eyebrow">Our Team</div>
          <h2>
            Agent-Based Process Automation: The Key to the Future for Large
            Enterprises
          </h2>
          <p className="lead">
            The future of work is here. Agent-Based Process Automation is
            revolutionizing industries by automating complex tasks and unlocking
            new levels of efficiency. As businesses grapple with increasing
            complexity, APA offers a powerful solution to streamline operations
            and drive innovation.
          </p>
        </Container>

        <Container wide>
          <div className="team-photos">
            <div className="photo" />
            <div className="photo mid" />
            <div className="photo" />
          </div>
        </Container>
      </section>
    </div>
  )
}

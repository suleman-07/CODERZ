import { UseCaseCard } from '@/features/marketing/components/cards/UseCaseCard'
import { USE_CASES } from '@/features/marketing/constants/useCases'
import { Button } from '@/shared/components/ui/Button'

export function UseCasesSection() {
  return (
    <section className="usecases" id="usecases">
      <div className="uc-panel">
        <div className="eyebrow">Solutions</div>
        <h2>We&apos;ll help you get started</h2>
        <p className="sub">Powering teams in all types of industries</p>

        <div className="uc-cards">
          {USE_CASES.map((useCase) => (
            <UseCaseCard key={useCase.id} {...useCase} />
          ))}
        </div>

        <div className="uc-more">
          <Button variant="light">More case study</Button>
        </div>
      </div>
    </section>
  )
}

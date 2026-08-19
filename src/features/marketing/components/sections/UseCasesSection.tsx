import { UseCaseCard } from '@/features/marketing/components/cards/UseCaseCard'
import { USE_CASES } from '@/features/marketing/constants/useCases'
import { Button } from '@/shared/components/ui/Button'

export function UseCasesSection() {
  return (
    <section className="px-8 py-section-y max-960:px-5 max-560:px-3" id="usecases">
      <div className="relative mx-auto max-w-container rounded-[28px] border border-[rgba(234,236,240,0.85)] bg-soft px-10 pt-12 pb-14 text-center max-960:rounded-[24px] max-960:px-6 max-960:pt-10 max-960:pb-12 max-560:rounded-[20px] max-560:px-4 max-560:pt-8 max-560:pb-10">
        <div className="mb-2.5 text-[13px] font-semibold text-brand">Solutions</div>
        <h2 className="text-[clamp(24px,3vw,32px)] font-semibold tracking-[-0.02em] max-640:text-[clamp(22px,5.5vw,28px)]">
          We&apos;ll help you get started
        </h2>
        <p className="mt-2.5 text-[13.5px] text-muted">
          Powering teams in all types of industries
        </p>

        <div className="mt-10 grid grid-cols-3 items-center gap-5 text-left max-1100:gap-4 max-960:mx-auto max-960:max-w-[520px] max-960:grid-cols-1">
          {USE_CASES.map((useCase) => (
            <UseCaseCard key={useCase.id} {...useCase} />
          ))}
        </div>

        <div className="mt-9">
          <Button variant="light" className="shadow-none">
            More case study
          </Button>
        </div>
      </div>
    </section>
  )
}

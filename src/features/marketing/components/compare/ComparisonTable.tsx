import {
  COMPARE_CHATGPT_NAME,
  COMPARE_PLATFORM_NAME,
} from '@/features/marketing/constants/compareVsChatgpt'
import { Container } from '@/shared/components/ui/Container'

interface CompareTableRow {
  feature: string
  ours: string
  theirs: string
}

interface ComparisonTableProps {
  title: string
  rows: CompareTableRow[]
  ourLabel?: string
  theirLabel?: string
}

export function ComparisonTable({
  title,
  rows,
  ourLabel = COMPARE_PLATFORM_NAME,
  theirLabel = COMPARE_CHATGPT_NAME,
}: ComparisonTableProps) {
  return (
    <section className="py-section-y" aria-labelledby="compare-table-title">
      <Container>
        <h2
          id="compare-table-title"
          className="mx-auto max-w-[580px] text-center text-[clamp(24px,3vw,32px)] font-semibold leading-[1.25] tracking-[-0.025em] text-ink max-640:text-[clamp(22px,5vw,26px)]"
        >
          {title}
        </h2>

        <div className="mt-9 overflow-hidden rounded-[16px] border border-line bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-line">
                  <th
                    scope="col"
                    className="w-[28%] px-5 py-3.5 text-[11.5px] font-[650] tracking-[0.04em] text-muted uppercase max-560:px-4"
                  >
                    Feature
                  </th>
                  <th
                    scope="col"
                    className="w-[36%] bg-[rgba(109,75,240,0.08)] px-5 py-3.5 text-[11.5px] font-[650] tracking-[0.04em] text-brand uppercase max-560:px-4"
                  >
                    {ourLabel}
                  </th>
                  <th
                    scope="col"
                    className="w-[36%] px-5 py-3.5 text-[11.5px] font-[650] tracking-[0.04em] text-muted uppercase max-560:px-4"
                  >
                    {theirLabel}
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.feature} className="border-b border-line last:border-b-0">
                    <th
                      scope="row"
                      className="px-5 py-4 align-top text-[13.5px] font-semibold text-ink max-560:px-4"
                    >
                      {row.feature}
                    </th>
                    <td className="bg-[rgba(109,75,240,0.05)] px-5 py-4 align-top text-[13.5px] leading-[1.55] text-ink max-560:px-4">
                      {row.ours}
                    </td>
                    <td className="px-5 py-4 align-top text-[13.5px] leading-[1.55] text-body max-560:px-4">
                      {row.theirs}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Container>
    </section>
  )
}

import { Link } from 'react-router-dom'
import { useSettings } from '@/features/settings/hooks/useSettings'
import { CREDIT_USAGE } from '@/features/billing/constants/usage'
import { PLAN_CREDITS, PLAN_LABEL } from '@/features/billing/constants/plans'
import {
  pageEyebrow,
  pageHeader,
  pageLead,
  pageTitle,
  settingsBtnPrimary,
  supportPage,
} from '@/features/settings/lib/tw'

const dateFormatter = new Intl.DateTimeFormat('en', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
})

export function CreditsPage() {
  const { settings } = useSettings()
  const used = CREDIT_USAGE.reduce((sum, row) => sum + row.credits, 0)
  const allotment = PLAN_CREDITS[settings.billing.plan]
  const remaining = Math.max(0, allotment - used)
  const usedPercent = Math.min(100, Math.round((used / allotment) * 100))

  return (
    <div className={supportPage}>
      <header className={pageHeader}>
        <div>
          <p className={pageEyebrow}>Billing</p>
          <h1 className={pageTitle}>Credit usage</h1>
          <p className={pageLead}>
            Credits power generation, previews, and rebuilds. Unused credits do not roll over.
          </p>
        </div>
        <Link to="/app/plans" className={`${settingsBtnPrimary} h-[38px] px-[14px] no-underline`}>
          Get more credits
        </Link>
      </header>

      <div className="mb-5 grid grid-cols-3 gap-3 max-640:grid-cols-1">
        <div className="rounded-[16px] border border-line bg-white px-[18px] py-4 dark:bg-[#121a2b]">
          <p className="text-[12px] font-semibold text-muted">Remaining</p>
          <p className="mt-1 text-[28px] tracking-[-0.04em] text-ink">{remaining}</p>
          <p className="mt-0.5 text-[12.5px] text-muted">of {allotment} this month</p>
        </div>
        <div className="rounded-[16px] border border-line bg-white px-[18px] py-4 dark:bg-[#121a2b]">
          <p className="text-[12px] font-semibold text-muted">Used</p>
          <p className="mt-1 text-[28px] tracking-[-0.04em] text-ink">{used}</p>
          <p className="mt-0.5 text-[12.5px] text-muted">{usedPercent}% of allotment</p>
        </div>
        <div className="rounded-[16px] border border-line bg-white px-[18px] py-4 dark:bg-[#121a2b]">
          <p className="text-[12px] font-semibold text-muted">Plan</p>
          <p className="mt-1 text-[28px] tracking-[-0.04em] text-ink">
            {PLAN_LABEL[settings.billing.plan]}
          </p>
          <p className="mt-0.5 text-[12.5px] text-muted">Resets on Sep 1, 2026</p>
        </div>
      </div>

      <div className="mb-6 rounded-[16px] border border-line bg-white px-[18px] py-4 dark:bg-[#121a2b]">
        <div className="mb-2 flex items-center justify-between text-[12.5px] text-muted">
          <span>This month</span>
          <span>
            {used} / {allotment}
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-soft dark:bg-[#1a2438]">
          <div
            className="h-full rounded-full bg-brand-grad bg-origin-border"
            style={{ width: `${usedPercent}%` }}
          />
        </div>
      </div>

      <div className="overflow-hidden rounded-[16px] border border-line bg-white dark:bg-[#121a2b]">
        <div className="border-b border-line px-[18px] py-3.5">
          <h2 className="text-[15px] font-650 text-ink">Recent usage</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[13px]">
            <thead>
              <tr className="bg-[#fbfafd] dark:bg-[#121a2b]">
                <th className="px-[18px] py-3 text-left text-[11px] font-semibold tracking-[0.04em] text-muted uppercase">
                  Date
                </th>
                <th className="px-[18px] py-3 text-left text-[11px] font-semibold tracking-[0.04em] text-muted uppercase">
                  Action
                </th>
                <th className="px-[18px] py-3 text-left text-[11px] font-semibold tracking-[0.04em] text-muted uppercase">
                  Project
                </th>
                <th className="px-[18px] py-3 text-right text-[11px] font-semibold tracking-[0.04em] text-muted uppercase">
                  Credits
                </th>
              </tr>
            </thead>
            <tbody>
              {CREDIT_USAGE.map((row) => (
                <tr key={row.id} className="border-t border-line">
                  <td className="px-[18px] py-3 text-muted">
                    {dateFormatter.format(new Date(row.date))}
                  </td>
                  <td className="px-[18px] py-3 text-ink">{row.action}</td>
                  <td className="px-[18px] py-3 text-body">{row.project}</td>
                  <td className="px-[18px] py-3 text-right font-650 tabular-nums text-ink">
                    −{row.credits}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

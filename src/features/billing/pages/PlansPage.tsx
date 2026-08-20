import { useState } from 'react'
import { Check } from 'lucide-react'
import { useSettings } from '@/features/settings/hooks/useSettings'
import { SettingsModal } from '@/features/settings/components/SettingsModal'
import {
  APP_PLANS,
  COMPARE_ROWS,
  PLAN_CREDITS,
  PLAN_LABEL,
  type BillingCycle,
} from '@/features/billing/constants/plans'
import { cn } from '@/shared/lib/cn'
import {
  pageEyebrow,
  pageHeader,
  pageLead,
  pageTitle,
  settingsBtnGhost,
  settingsBtnPrimary,
  supportPage,
} from '@/features/settings/lib/tw'

export function PlansPage() {
  const { settings, persist } = useSettings()
  const [cycle, setCycle] = useState<BillingCycle>('monthly')
  const [confirm, setConfirm] = useState<'pro' | 'free' | null>(null)
  const current = settings.billing.plan

  const applyPlan = (plan: 'free' | 'pro') => {
    persist({
      ...settings,
      billing: {
        ...settings.billing,
        plan,
        creditsLeft: PLAN_CREDITS[plan],
      },
    })
    setConfirm(null)
  }

  return (
    <div className={supportPage}>
      <header className={pageHeader}>
        <div>
          <p className={pageEyebrow}>Billing</p>
          <h1 className={pageTitle}>Plans</h1>
          <p className={pageLead}>
            Pick a workspace tier. Credits reset monthly and power builds, previews, and AI edits.
          </p>
        </div>
        <div
          className="inline-flex rounded-full border border-line bg-white p-1 dark:bg-[#121a2b]"
          role="group"
          aria-label="Billing cycle"
        >
          {(['monthly', 'yearly'] as const).map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={cycle === item}
              className={cn(
                'h-[32px] rounded-full px-3.5 text-[12.5px] font-650 capitalize',
                cycle === item
                  ? 'bg-brand-grad bg-origin-border text-white'
                  : 'text-muted hover:text-brand-dark',
              )}
              onClick={() => setCycle(item)}
            >
              {item}
              {item === 'yearly' ? (
                <span className={cn('ml-1.5', cycle === item ? 'text-white/80' : 'text-brand')}>
                  −20%
                </span>
              ) : null}
            </button>
          ))}
        </div>
      </header>

      <p className="mb-4 text-[13px] text-muted">
        You are on <strong className="text-ink">{PLAN_LABEL[current]}</strong>
        {' · '}
        {settings.billing.creditsLeft} credits left this month.
      </p>

      <div className="grid grid-cols-3 gap-4 max-960:grid-cols-1">
        {APP_PLANS.map((plan) => {
          const price = cycle === 'yearly' ? plan.yearly : plan.monthly
          const isCurrent = plan.id === current
          const selectable = plan.id === 'free' || plan.id === 'pro'

          return (
            <article
              key={plan.id}
              className={cn(
                'relative flex flex-col overflow-hidden rounded-[18px] border bg-white p-5 dark:bg-[#121a2b]',
                plan.recommended
                  ? 'border-[rgba(109,75,240,0.28)] shadow-[0_12px_32px_-18px_rgba(109,75,240,0.45)]'
                  : 'border-line',
              )}
            >
              {plan.recommended ? (
                <span
                  className="absolute top-3 bottom-3 left-0 w-[3px] rounded-full bg-brand-grad"
                  aria-hidden
                />
              ) : null}
              <p className="text-[11px] font-bold tracking-[0.06em] text-brand uppercase">
                {plan.eyebrow}
              </p>
              <h2 className="mt-1.5 text-[22px] tracking-[-0.03em] text-ink">{plan.name}</h2>
              <p className="mt-1 min-h-[44px] text-[13px] leading-normal text-muted">
                {plan.description}
              </p>
              <p className="mt-4 flex items-baseline gap-1">
                <strong className="text-[32px] tracking-[-0.04em] text-ink">{price}</strong>
                <span className="text-[13px] text-muted">{plan.period}</span>
              </p>
              <p className="mt-1 text-[12.5px] text-muted">
                {plan.credits === 'custom' ? 'Custom credits' : `${plan.credits} credits / month`}
              </p>
              <ul className="mt-4 mb-5 grid flex-1 gap-2">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-[13px] leading-normal text-body"
                  >
                    <Check size={15} className="mt-0.5 shrink-0 text-brand" aria-hidden />
                    {feature}
                  </li>
                ))}
              </ul>
              {selectable ? (
                <button
                  type="button"
                  className={cn(
                    isCurrent ? settingsBtnGhost : settingsBtnPrimary,
                    'mt-auto h-[38px] w-full',
                  )}
                  disabled={isCurrent}
                  onClick={() => setConfirm(plan.id === 'free' ? 'free' : 'pro')}
                >
                  {isCurrent ? 'Current plan' : plan.id === 'free' ? 'Switch to Free' : 'Upgrade to Builder'}
                </button>
              ) : (
                <a
                  href="mailto:sales@coderz.dev"
                  className={`${settingsBtnGhost} mt-auto h-[38px] w-full no-underline`}
                >
                  Talk to sales
                </a>
              )}
            </article>
          )
        })}
      </div>

      <section className="mt-8 overflow-hidden rounded-[16px] border border-line bg-white dark:bg-[#121a2b]">
        <div className="border-b border-line px-[18px] py-3.5">
          <h2 className="text-[15px] font-650 text-ink">Compare at a glance</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[13px]">
            <thead>
              <tr>
                <th className="px-[18px] py-3 text-left font-semibold text-muted"> </th>
                <th className="px-[18px] py-3 text-left font-semibold text-ink">Free</th>
                <th className="px-[18px] py-3 text-left font-semibold text-ink">Builder</th>
                <th className="px-[18px] py-3 text-left font-semibold text-ink">Studio</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE_ROWS.map((row) => (
                <tr key={row.label} className="border-t border-line">
                  <td className="px-[18px] py-3 text-muted">{row.label}</td>
                  <td className="px-[18px] py-3 text-body">{row.free}</td>
                  <td className="px-[18px] py-3 font-medium text-ink">{row.pro}</td>
                  <td className="px-[18px] py-3 text-body">{row.studio}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {confirm ? (
        <SettingsModal
          title={confirm === 'pro' ? 'Upgrade to Builder?' : 'Switch to Free?'}
          description={
            confirm === 'pro'
              ? '$29/month · 500 credits · private projects · priority builds'
              : 'You will keep public projects and 42 monthly credits.'
          }
          onClose={() => setConfirm(null)}
          footer={
            <>
              <button type="button" className={settingsBtnGhost} onClick={() => setConfirm(null)}>
                Cancel
              </button>
              <button
                type="button"
                className={settingsBtnPrimary}
                onClick={() => applyPlan(confirm)}
              >
                Confirm
              </button>
            </>
          }
        >
          <p className="text-[13px] leading-normal text-muted">
            Credits refresh immediately to this plan’s monthly allotment in this demo workspace.
          </p>
        </SettingsModal>
      ) : null}
    </div>
  )
}

import { useState } from 'react'
import { Check, Minus, Sparkles } from 'lucide-react'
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
  settingsSave,
  supportPage,
} from '@/features/settings/lib/tw'

function CompareCell({ value, emphasize }: { value: string; emphasize?: boolean }) {
  const isYes = value === 'Yes'
  const isEmpty = value === '—'

  if (isYes) {
    return (
      <span
        className={cn(
          'inline-flex size-7 items-center justify-center rounded-full',
          emphasize
            ? 'bg-[rgba(109,75,240,0.12)] text-brand'
            : 'bg-[#ecfdf3] text-[#027a48]',
        )}
      >
        <Check size={15} strokeWidth={2.5} aria-hidden />
        <span className="sr-only">Yes</span>
      </span>
    )
  }

  if (isEmpty) {
    return (
      <span className="inline-flex size-7 items-center justify-center rounded-full bg-soft text-faint dark:bg-[#1a2438]">
        <Minus size={14} aria-hidden />
        <span className="sr-only">Not included</span>
      </span>
    )
  }

  return (
    <span
      className={cn(
        'text-[14px] font-650 tabular-nums',
        emphasize ? 'text-brand-dark' : 'text-ink',
      )}
    >
      {value}
    </span>
  )
}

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
          className="inline-flex rounded-full border border-line bg-white p-1 shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:bg-[#121a2b]"
          role="group"
          aria-label="Billing cycle"
        >
          {(['monthly', 'yearly'] as const).map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={cycle === item}
              className={cn(
                'h-[34px] rounded-full px-3.5 text-[12.5px] font-650 capitalize transition-[background,color,transform] duration-200',
                cycle === item
                  ? 'bg-ink text-white'
                  : 'text-muted hover:bg-soft hover:text-brand-dark',
              )}
              onClick={() => setCycle(item)}
            >
              {item}
              {item === 'yearly' ? (
                <span
                  className={cn(
                    'ml-1.5 rounded-full px-1.5 py-0.5 text-[10px] font-bold tracking-[0.02em]',
                    cycle === item ? 'bg-white/15 text-white' : 'bg-lavender text-brand',
                  )}
                >
                  −20%
                </span>
              ) : null}
            </button>
          ))}
        </div>
      </header>

      <div className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-[12px] border border-line bg-white px-3.5 py-2 text-[13px] text-muted shadow-[0_1px_2px_rgba(16,24,40,0.03)] dark:bg-[#121a2b]">
        <span className="inline-flex size-6 items-center justify-center rounded-full bg-lavender text-brand">
          <Sparkles size={13} aria-hidden />
        </span>
        <span>
          You are on <strong className="text-ink">{PLAN_LABEL[current]}</strong>
          {' · '}
          {settings.billing.creditsLeft} credits left this month
        </span>
      </div>

      <div className="grid grid-cols-3 items-stretch gap-4 max-960:grid-cols-1">
        {APP_PLANS.map((plan, index) => {
          const price = cycle === 'yearly' ? plan.yearly : plan.monthly
          const isCurrent = plan.id === current
          const selectable = plan.id === 'free' || plan.id === 'pro'

          return (
            <article
              key={plan.id}
              style={{ animationDelay: `${index * 60}ms` }}
              className={cn(
                'group relative flex flex-col overflow-hidden rounded-[20px] border bg-white p-5 transition-[transform,box-shadow,border-color] duration-200 ease-[ease] dark:bg-[#121a2b]',
                'hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-20px_rgba(16,24,40,0.22)]',
                'motion-safe:animate-[mission-pillar-in_0.45s_ease_both]',
                plan.recommended
                  ? 'border-[rgba(109,75,240,0.35)] shadow-[0_14px_40px_-22px_rgba(109,75,240,0.5)] hover:border-[rgba(109,75,240,0.5)]'
                  : 'border-line hover:border-[#ddd4ff]',
                isCurrent && !plan.recommended && 'ring-1 ring-[rgba(16,24,40,0.06)]',
              )}
            >
              {plan.recommended ? (
                <span
                  className="absolute top-3 bottom-3 left-0 w-[3px] rounded-full bg-brand-grad"
                  aria-hidden
                />
              ) : null}

              <div className="flex items-start justify-between gap-2">
                <p className="text-[11px] font-bold tracking-[0.06em] text-brand uppercase">
                  {plan.eyebrow}
                </p>
                {plan.recommended ? (
                  <span className="inline-flex items-center rounded-full bg-lavender px-2 py-0.5 text-[10px] font-bold tracking-[0.02em] text-brand-dark uppercase">
                    Best value
                  </span>
                ) : null}
                {isCurrent ? (
                  <span className="inline-flex items-center rounded-full bg-soft px-2 py-0.5 text-[10px] font-bold tracking-[0.02em] text-muted uppercase dark:bg-[#1a2438]">
                    Active
                  </span>
                ) : null}
              </div>

              <h2 className="mt-2 text-[24px] tracking-[-0.03em] text-ink">{plan.name}</h2>
              <p className="mt-1.5 min-h-[44px] text-[13.5px] leading-[1.5] text-muted">
                {plan.description}
              </p>

              <div className="mt-5 rounded-[14px] bg-soft px-3.5 py-3 dark:bg-[#1a2438]">
                <p className="flex items-baseline gap-1">
                  <strong className="text-[34px] tracking-[-0.04em] text-ink transition-[transform] duration-200 group-hover:scale-[1.02]">
                    {price}
                  </strong>
                  <span className="text-[13px] text-muted">{plan.period}</span>
                </p>
                <p className="mt-1 text-[12.5px] text-muted">
                  {plan.credits === 'custom'
                    ? 'Custom credits'
                    : `${plan.credits.toLocaleString()} credits / month`}
                </p>
              </div>

              <ul className="mt-4 mb-5 grid flex-1 gap-2.5">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-[13.5px] leading-normal text-body"
                  >
                    <span className="mt-0.5 inline-flex size-[18px] shrink-0 items-center justify-center rounded-full bg-lavender text-brand">
                      <Check size={12} strokeWidth={2.75} aria-hidden />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              {selectable ? (
                <button
                  type="button"
                  className={cn(
                    isCurrent ? settingsBtnGhost : settingsSave,
                    'mt-auto h-[40px] w-full transition-[transform,filter] duration-150 hover:enabled:-translate-y-px',
                  )}
                  disabled={isCurrent}
                  onClick={() => setConfirm(plan.id === 'free' ? 'free' : 'pro')}
                >
                  {isCurrent
                    ? 'Current plan'
                    : plan.id === 'free'
                      ? 'Switch to Free'
                      : 'Upgrade to Builder'}
                </button>
              ) : (
                <a
                  href="mailto:sales@coderz.dev"
                  className={cn(
                    settingsBtnGhost,
                    'mt-auto h-[40px] w-full no-underline transition-transform duration-150 hover:-translate-y-px',
                  )}
                >
                  Talk to sales
                </a>
              )}
            </article>
          )
        })}
      </div>

      <section className="mt-10 overflow-hidden rounded-[20px] border border-line bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04)] dark:bg-[#121a2b]">
        <div className="border-b border-line bg-[linear-gradient(180deg,#fbfafd_0%,#ffffff_100%)] px-5 py-4 dark:bg-none">
          <p className="text-[11px] font-bold tracking-[0.06em] text-brand uppercase">
            Comparison
          </p>
          <h2 className="mt-1 text-[18px] tracking-[-0.02em] text-ink">Compare at a glance</h2>
          <p className="mt-1 max-w-[52ch] text-[13px] leading-normal text-muted">
            See what changes when you move up a tier—credits, privacy, seats, and support.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-[13px]">
            <thead>
              <tr>
                <th
                  scope="col"
                  className="w-[32%] px-5 py-4 text-left text-[12px] font-semibold tracking-[0.02em] text-muted"
                >
                  Feature
                </th>
                {(['Free', 'Builder', 'Studio'] as const).map((name) => {
                  const isBuilder = name === 'Builder'
                  return (
                    <th
                      key={name}
                      scope="col"
                      className={cn(
                        'px-5 py-4 text-center',
                        isBuilder && 'bg-[rgba(109,75,240,0.04)] dark:bg-[rgba(109,75,240,0.1)]',
                      )}
                    >
                      <span
                        className={cn(
                          'inline-flex flex-col items-center gap-1',
                          isBuilder ? 'text-brand-dark' : 'text-ink',
                        )}
                      >
                        <span className="text-[14px] font-650 tracking-[-0.02em]">{name}</span>
                        {isBuilder ? (
                          <span className="rounded-full bg-lavender px-2 py-0.5 text-[9.5px] font-bold tracking-[0.04em] text-brand uppercase">
                            Recommended
                          </span>
                        ) : (
                          <span className="h-[18px]" aria-hidden />
                        )}
                      </span>
                    </th>
                  )
                })}
              </tr>
            </thead>
            <tbody>
              {COMPARE_ROWS.map((row, rowIndex) => (
                <tr
                  key={row.label}
                  className={cn(
                    'border-t border-line transition-colors duration-150 hover:bg-[rgba(244,241,255,0.45)] dark:hover:bg-[rgba(109,75,240,0.08)]',
                    rowIndex % 2 === 1 && 'bg-[#fcfcfd] dark:bg-transparent',
                  )}
                >
                  <th
                    scope="row"
                    className="px-5 py-3.5 text-left text-[13.5px] font-medium text-body"
                  >
                    {row.label}
                  </th>
                  <td className="px-5 py-3.5 text-center align-middle">
                    <span className="inline-flex justify-center">
                      <CompareCell value={row.free} />
                    </span>
                  </td>
                  <td className="bg-[rgba(109,75,240,0.04)] px-5 py-3.5 text-center align-middle dark:bg-[rgba(109,75,240,0.1)]">
                    <span className="inline-flex justify-center">
                      <CompareCell value={row.pro} emphasize />
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-center align-middle">
                    <span className="inline-flex justify-center">
                      <CompareCell value={row.studio} />
                    </span>
                  </td>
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
              <button type="button" className={settingsSave} onClick={() => applyPlan(confirm)}>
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

import { Link } from 'react-router-dom'
import { useMemo } from 'react'
import {
  ArrowUpRight,
  Coins,
  FolderKanban,
  Gauge,
  RefreshCw,
  Sparkles,
  Wand2,
  Eye,
  Shield,
  LayoutTemplate,
} from 'lucide-react'
import { useSettings } from '@/features/settings/hooks/useSettings'
import {
  CREDIT_PERIOD_START,
  CREDIT_RESET_AT,
  CREDIT_USAGE,
  type CreditActionKind,
} from '@/features/billing/constants/usage'
import { PLAN_CREDITS, PLAN_LABEL } from '@/features/billing/constants/plans'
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

const dateFormatter = new Intl.DateTimeFormat('en', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
})

const ACTION_META: Record<
  CreditActionKind,
  { label: string; className: string; icon: typeof Wand2 }
> = {
  rebuild: {
    label: 'Rebuild',
    className: 'bg-lavender text-brand-dark',
    icon: RefreshCw,
  },
  preview: {
    label: 'Preview',
    className: 'bg-[#eef6ff] text-[#3554c0]',
    icon: Eye,
  },
  generate: {
    label: 'Generate',
    className: 'bg-[#fdf2f8] text-[#be185d]',
    icon: Wand2,
  },
  setup: {
    label: 'Setup',
    className: 'bg-[#ecfdf3] text-[#027a48]',
    icon: Shield,
  },
  template: {
    label: 'Template',
    className: 'bg-[#fff7ed] text-[#c2410c]',
    icon: LayoutTemplate,
  },
}

function daysBetween(from: Date, to: Date) {
  return Math.max(1, Math.ceil((to.getTime() - from.getTime()) / 86_400_000))
}

export function CreditsPage() {
  const { settings } = useSettings()
  const allotment = PLAN_CREDITS[settings.billing.plan]
  const planLabel = PLAN_LABEL[settings.billing.plan]

  const stats = useMemo(() => {
    const used = CREDIT_USAGE.reduce((sum, row) => sum + row.credits, 0)
    const remaining = Math.max(0, allotment - used)
    const usedPercent = Math.min(100, Math.round((used / allotment) * 100))
    const now = new Date('2026-08-20T12:00:00.000Z')
    const periodStart = new Date(CREDIT_PERIOD_START)
    const resetAt = new Date(CREDIT_RESET_AT)
    const daysElapsed = daysBetween(periodStart, now)
    const daysLeft = Math.max(0, daysBetween(now, resetAt))
    const dailyBurn = used / daysElapsed
    const projected = Math.round(dailyBurn * (daysElapsed + daysLeft))
    const runwayDays =
      dailyBurn > 0 ? Math.floor(remaining / dailyBurn) : daysLeft
    const willExhaust = projected > allotment

    const byProject = Object.entries(
      CREDIT_USAGE.reduce<Record<string, number>>((acc, row) => {
        acc[row.project] = (acc[row.project] ?? 0) + row.credits
        return acc
      }, {}),
    )
      .map(([project, credits]) => ({ project, credits }))
      .sort((a, b) => b.credits - a.credits)

    const topProject = byProject[0]
    const topShare = topProject ? Math.round((topProject.credits / used) * 100) : 0

    return {
      used,
      remaining,
      usedPercent,
      daysLeft,
      dailyBurn,
      projected,
      runwayDays,
      willExhaust,
      byProject,
      topProject,
      topShare,
      resetAt,
    }
  }, [allotment])

  return (
    <div className={supportPage}>
      <header className={pageHeader}>
        <div>
          <p className={pageEyebrow}>Billing</p>
          <h1 className={pageTitle}>Credit usage</h1>
          <p className={pageLead}>
            Track how credits are spent across builds and projects. Unused credits do not roll
            over.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link to="/app/plans" className={`${settingsBtnGhost} h-[38px] px-[14px] no-underline`}>
            View plans
          </Link>
          <Link to="/app/plans" className={`${settingsSave} no-underline`}>
            Get more credits
          </Link>
        </div>
      </header>

      <div className="mb-4 grid grid-cols-3 gap-3 max-640:grid-cols-1">
        <div className="rounded-[18px] border border-line bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,0.03)] dark:bg-[#121a2b]">
          <div className="flex items-center justify-between">
            <p className="text-[12px] font-semibold text-muted">Remaining</p>
            <span className="grid size-8 place-items-center rounded-[10px] bg-lavender text-brand">
              <Coins size={16} aria-hidden />
            </span>
          </div>
          <p className="mt-2 text-[30px] tracking-[-0.04em] text-ink">{stats.remaining}</p>
          <p className="mt-0.5 text-[12.5px] text-muted">
            of {allotment} on {planLabel}
          </p>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-soft dark:bg-[#1a2438]">
            <div
              className="h-full rounded-full bg-ink"
              style={{ width: `${100 - stats.usedPercent}%` }}
            />
          </div>
        </div>

        <div className="rounded-[18px] border border-line bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,0.03)] dark:bg-[#121a2b]">
          <div className="flex items-center justify-between">
            <p className="text-[12px] font-semibold text-muted">Used this month</p>
            <span className="grid size-8 place-items-center rounded-[10px] bg-[#fff1f2] text-[#e11d48]">
              <Gauge size={16} aria-hidden />
            </span>
          </div>
          <p className="mt-2 text-[30px] tracking-[-0.04em] text-ink">{stats.used}</p>
          <p className="mt-0.5 text-[12.5px] text-muted">
            {stats.usedPercent}% · ~{stats.dailyBurn.toFixed(1)} / day
          </p>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-soft dark:bg-[#1a2438]">
            <div
              className="h-full rounded-full bg-brand-grad bg-origin-border"
              style={{ width: `${stats.usedPercent}%` }}
            />
          </div>
        </div>

        <div className="rounded-[18px] border border-[rgba(109,75,240,0.18)] bg-[linear-gradient(160deg,#f7f4ff_0%,#ffffff_70%)] p-4 shadow-[0_1px_2px_rgba(16,24,40,0.03)] dark:border-[rgba(109,75,240,0.28)] dark:bg-[#121a2b]">
          <div className="flex items-center justify-between">
            <p className="text-[12px] font-semibold text-muted">Plan & reset</p>
            <span className="grid size-8 place-items-center rounded-[10px] bg-white text-brand shadow-[0_1px_2px_rgba(109,75,240,0.12)] dark:bg-[#1a2438]">
              <Sparkles size={16} aria-hidden />
            </span>
          </div>
          <p className="mt-2 text-[30px] tracking-[-0.04em] text-ink">{planLabel}</p>
          <p className="mt-0.5 text-[12.5px] text-muted">
            Resets {dateFormatter.format(stats.resetAt)} · {stats.daysLeft} days left
          </p>
          <Link
            to="/app/plans"
            className="mt-3 inline-flex items-center gap-1 text-[12.5px] font-650 text-brand no-underline hover:text-brand-dark"
          >
            Change plan
            <ArrowUpRight size={13} aria-hidden />
          </Link>
        </div>
      </div>

      <div className="mb-5 grid grid-cols-[1.4fr_1fr] gap-3 max-900:grid-cols-1">
        <div className="rounded-[18px] border border-line bg-white p-4 dark:bg-[#121a2b]">
          <div className="mb-3 flex items-start justify-between gap-3">
            <div>
              <h2 className="text-[15px] font-650 text-ink">Month progress</h2>
              <p className="mt-0.5 text-[12.5px] text-muted">
                {stats.used} of {allotment} credits used · projected {stats.projected} by reset
              </p>
            </div>
            <span
              className={cn(
                'shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold',
                stats.willExhaust
                  ? 'bg-[#fef3f2] text-[#b42318]'
                  : 'bg-[#ecfdf3] text-[#027a48]',
              )}
            >
              {stats.willExhaust ? 'May run out early' : 'On track'}
            </span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-soft dark:bg-[#1a2438]">
            <div
              className="h-full rounded-full bg-brand-grad bg-origin-border transition-[width] duration-500"
              style={{ width: `${stats.usedPercent}%` }}
            />
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 max-560:grid-cols-1">
            <div className="rounded-[12px] bg-soft px-3 py-2.5 dark:bg-[#1a2438]">
              <p className="text-[11px] font-semibold text-muted">Daily burn</p>
              <p className="mt-0.5 text-[16px] font-650 tabular-nums text-ink">
                {stats.dailyBurn.toFixed(1)}
              </p>
            </div>
            <div className="rounded-[12px] bg-soft px-3 py-2.5 dark:bg-[#1a2438]">
              <p className="text-[11px] font-semibold text-muted">Runway</p>
              <p className="mt-0.5 text-[16px] font-650 tabular-nums text-ink">
                {Math.min(stats.runwayDays, stats.daysLeft)} days
              </p>
            </div>
            <div className="rounded-[12px] bg-soft px-3 py-2.5 dark:bg-[#1a2438]">
              <p className="text-[11px] font-semibold text-muted">Until reset</p>
              <p className="mt-0.5 text-[16px] font-650 tabular-nums text-ink">
                {stats.daysLeft} days
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-[18px] border border-line bg-white p-4 dark:bg-[#121a2b]">
          <div className="mb-3 flex items-center gap-2">
            <span className="grid size-8 place-items-center rounded-[10px] bg-lavender text-brand">
              <FolderKanban size={15} aria-hidden />
            </span>
            <div>
              <h2 className="text-[15px] font-650 text-ink">By project</h2>
              <p className="text-[12px] text-muted">Where credits are going</p>
            </div>
          </div>
          <ul className="grid gap-3">
            {stats.byProject.map((item) => {
              const share = Math.round((item.credits / stats.used) * 100)
              return (
                <li key={item.project}>
                  <div className="mb-1 flex items-center justify-between gap-2 text-[12.5px]">
                    <span className="font-medium text-ink">{item.project}</span>
                    <span className="tabular-nums text-muted">
                      {item.credits} · {share}%
                    </span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-soft dark:bg-[#1a2438]">
                    <div
                      className="h-full rounded-full bg-brand-grad bg-origin-border"
                      style={{ width: `${share}%` }}
                    />
                  </div>
                </li>
              )
            })}
          </ul>
          {stats.topProject ? (
            <p className="mt-3 rounded-[12px] bg-soft px-3 py-2.5 text-[12.5px] leading-normal text-muted dark:bg-[#1a2438]">
              <strong className="text-ink">{stats.topProject.project}</strong> used{' '}
              {stats.topShare}% of this month’s credits—mostly rebuilds and generation.
            </p>
          ) : null}
        </div>
      </div>

      <div className="overflow-hidden rounded-[18px] border border-line bg-white shadow-[0_1px_2px_rgba(16,24,40,0.03)] dark:bg-[#121a2b]">
        <div className="flex flex-wrap items-end justify-between gap-2 border-b border-line px-5 py-4">
          <div>
            <h2 className="text-[15px] font-650 text-ink">Recent activity</h2>
            <p className="mt-0.5 text-[12.5px] text-muted">
              Latest credit events across your workspace
            </p>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[13px]">
            <thead>
              <tr className="bg-[#fbfafd] dark:bg-[#121a2b]">
                <th className="px-5 py-3 text-left text-[11px] font-semibold tracking-[0.04em] text-muted uppercase">
                  Date
                </th>
                <th className="px-5 py-3 text-left text-[11px] font-semibold tracking-[0.04em] text-muted uppercase">
                  Action
                </th>
                <th className="px-5 py-3 text-left text-[11px] font-semibold tracking-[0.04em] text-muted uppercase">
                  Project
                </th>
                <th className="px-5 py-3 text-right text-[11px] font-semibold tracking-[0.04em] text-muted uppercase">
                  Credits
                </th>
              </tr>
            </thead>
            <tbody>
              {CREDIT_USAGE.map((row) => {
                const meta = ACTION_META[row.kind]
                const Icon = meta.icon
                return (
                  <tr
                    key={row.id}
                    className="border-t border-line transition-colors duration-150 hover:bg-[rgba(244,241,255,0.45)] dark:hover:bg-[rgba(109,75,240,0.08)]"
                  >
                    <td className="px-5 py-3.5 whitespace-nowrap text-muted">
                      {dateFormatter.format(new Date(row.date))}
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={cn(
                          'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-650',
                          meta.className,
                        )}
                      >
                        <Icon size={13} aria-hidden />
                        {row.action}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-body">{row.project}</td>
                    <td className="px-5 py-3.5 text-right font-650 tabular-nums text-ink">
                      −{row.credits}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

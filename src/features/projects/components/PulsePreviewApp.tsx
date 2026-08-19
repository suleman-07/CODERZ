import { useState } from 'react'
import { cn } from '@/shared/lib/cn'

type PreviewPage = 'overview' | 'activity' | 'reports' | 'settings'

const PAGES: Array<{ id: PreviewPage; label: string; path: string }> = [
  { id: 'overview', label: 'Overview', path: '/overview' },
  { id: 'activity', label: 'Activity', path: '/activity' },
  { id: 'reports', label: 'Reports', path: '/reports' },
  { id: 'settings', label: 'Settings', path: '/settings' },
]

interface PulsePreviewAppProps {
  projectName: string
  onPathChange?: (path: string) => void
}

const asideBtn = (active: boolean) =>
  cn(
    'block w-full cursor-pointer rounded-lg border-0 bg-transparent px-2.5 py-2 text-left text-12.5 font-[550] text-muted hover:bg-[#f2f4f7] hover:text-ink',
    active && 'bg-lavender text-brand',
  )

const mobileBtn = (active: boolean) =>
  cn(
    'h-[30px] flex-1 cursor-pointer whitespace-nowrap rounded-lg border-0 bg-transparent px-2.5 text-[12px] font-650 text-[#667085]',
    active && 'bg-white text-[#101828] shadow-[0_1px_2px_rgba(16,24,40,0.08)]',
  )

const filterBtn =
  'h-[34px] rounded-[9px] border border-line bg-white px-3 text-12.5 font-semibold text-body'

const chartClass =
  "relative mb-[14px] h-40 overflow-hidden rounded-[14px] border border-line bg-[linear-gradient(180deg,transparent_0_70%,rgba(109,75,240,0.08)_70%),repeating-linear-gradient(90deg,transparent,transparent_28px,rgba(16,24,40,0.04)_28px,rgba(16,24,40,0.04)_29px),#fff] after:absolute after:right-[18px] after:bottom-[28px] after:left-[18px] after:h-[70px] after:rounded-[999px_999px_0_0] after:bg-[linear-gradient(90deg,rgba(109,75,240,0.35),rgba(230,75,180,0.35))] after:content-[''] after:[clip-path:polygon(0_70%,18%_45%,36%_58%,55%_28%,74%_40%,100%_12%,100%_100%,0_100%)]"

const tableRow =
  'grid grid-cols-[1.4fr_0.7fr_0.6fr] gap-2.5 border-b border-line px-3 py-2.5 text-12.5'

const tableRowFull =
  'grid grid-cols-[1.4fr_0.8fr_0.7fr_0.7fr] gap-2.5 border-b border-line px-3 py-2.5 text-12.5'

const cardClass =
  'rounded-xl border border-line bg-white p-3'

const checkLabel =
  '!flex items-center gap-2.5 !grid-cols-none'

export function PulsePreviewApp({
  projectName,
  onPathChange,
}: PulsePreviewAppProps) {
  const [page, setPage] = useState<PreviewPage>('overview')
  const [range, setRange] = useState('7d')

  function goTo(next: PreviewPage) {
    setPage(next)
    const path = PAGES.find((item) => item.id === next)?.path ?? '/overview'
    onPathChange?.(path)
  }

  return (
    <div className="grid h-full min-h-[520px] grid-cols-[180px_1fr] overflow-hidden rounded-[14px] border border-[rgba(16,24,40,0.08)] bg-white max-960:grid-cols-1 group-data-[device=mobile]/device:grid-cols-1 group-data-[device=mobile]/device:rounded-none group-data-[device=mobile]/device:border-0">
      <aside
        className="grid content-start gap-1 border-r border-line bg-[#fcfcfd] px-2.5 py-[14px] max-960:hidden group-data-[device=mobile]/device:hidden"
        aria-label="App navigation"
      >
        <strong className="mx-1.5 mb-2 text-13.5 text-ink">{projectName}</strong>
        {PAGES.map((item) => (
          <button
            key={item.id}
            type="button"
            className={asideBtn(page === item.id)}
            onClick={() => goTo(item.id)}
          >
            {item.label}
          </button>
        ))}
      </aside>

      <main className="overflow-auto p-[18px]">
        <nav
          className="mb-[14px] hidden gap-1 overflow-x-auto rounded-[10px] bg-[#f2f4f7] p-[3px] group-data-[device=mobile]/device:flex"
          aria-label="Mobile pages"
        >
          {PAGES.map((item) => (
            <button
              key={item.id}
              type="button"
              className={mobileBtn(page === item.id)}
              onClick={() => goTo(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {page === 'overview' ? (
          <>
            <header className="mb-4 flex items-end justify-between gap-3">
              <div>
                <p className="text-[12px] font-650 text-muted">Analytics</p>
                <h2 className="mt-0.5 text-[22px] tracking-[-0.03em]">Welcome back</h2>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  className={cn(
                    filterBtn,
                    range === '7d' && 'border-[#c7b6ff] bg-[#f5f1ff] text-[#5b35d5]',
                  )}
                  onClick={() => setRange('7d')}
                >
                  Last 7 days
                </button>
                <button
                  type="button"
                  className={cn(
                    filterBtn,
                    range === '30d' && 'border-[#c7b6ff] bg-[#f5f1ff] text-[#5b35d5]',
                  )}
                  onClick={() => setRange('30d')}
                >
                  Last 30 days
                </button>
                <button type="button" className="h-[34px] rounded-[9px] border-0 bg-ink px-3 text-12.5 font-semibold text-white">
                  New item
                </button>
              </div>
            </header>
            <div className="mb-[14px] grid grid-cols-3 gap-2.5 max-560:grid-cols-1">
              <article className={cardClass}>
                <small className="mb-1.5 block text-11 text-muted">Active users</small>
                <strong className="block text-xl tracking-[-0.03em]">
                  {range === '7d' ? '12.4k' : '38.1k'}
                </strong>
                <em className="mt-1.5 inline-block text-[11.5px] font-bold not-italic text-[#067647]">
                  +8.2%
                </em>
              </article>
              <article className={cn(cardClass, 'border-[rgba(16,185,129,0.35)] bg-[linear-gradient(180deg,#f0fdf4,#fff)]')}>
                <small className="mb-1.5 block text-11 text-muted">Conversion</small>
                <strong className="block text-xl tracking-[-0.03em]">3.8%</strong>
                <em className="mt-1.5 inline-block text-[11.5px] font-bold not-italic text-[#067647]">
                  Healthy
                </em>
              </article>
              <article className={cardClass}>
                <small className="mb-1.5 block text-11 text-muted">Revenue</small>
                <strong className="block text-xl tracking-[-0.03em]">
                  {range === '7d' ? '$48k' : '$162k'}
                </strong>
                <em className="mt-1.5 inline-block text-[11.5px] font-bold not-italic text-[#067647]">
                  +12%
                </em>
              </article>
            </div>
            <div className={chartClass} />
            <div className="overflow-hidden rounded-xl border border-line">
              <div className={cn(tableRow, 'bg-soft text-[11.5px] font-bold text-muted')}>
                <span>Activity</span>
                <span>Status</span>
                <span>Time</span>
              </div>
              <div className={tableRow}>
                <span>Signup from Acme</span>
                <span>New</span>
                <span>2m ago</span>
              </div>
              <div className={tableRow}>
                <span>Invoice paid</span>
                <span>Done</span>
                <span>14m ago</span>
              </div>
              <div className={cn(tableRow, 'border-b-0')}>
                <span>Seat invited</span>
                <span>Pending</span>
                <span>1h ago</span>
              </div>
            </div>
          </>
        ) : null}

        {page === 'activity' ? (
          <>
            <header className="mb-4 flex items-end justify-between gap-3">
              <div>
                <p className="text-[12px] font-650 text-muted">Activity</p>
                <h2 className="mt-0.5 text-[22px] tracking-[-0.03em]">Live events</h2>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  className={cn(filterBtn, 'border-[#c7b6ff] bg-[#f5f1ff] text-[#5b35d5]')}
                >
                  All teams
                </button>
                <button type="button" className="h-[34px] rounded-[9px] border-0 bg-ink px-3 text-12.5 font-semibold text-white">
                  Export
                </button>
              </div>
            </header>
            <div className="overflow-hidden rounded-xl border border-line">
              <div className={cn(tableRowFull, 'bg-soft text-[11.5px] font-bold text-muted')}>
                <span>Event</span>
                <span>Team</span>
                <span>Status</span>
                <span>Time</span>
              </div>
              {[
                ['Signup from Acme', 'Growth', 'New', '2m ago'],
                ['Invoice paid', 'Finance', 'Done', '14m ago'],
                ['Seat invited', 'Ops', 'Pending', '1h ago'],
                ['Plan upgraded', 'Sales', 'Done', '3h ago'],
                ['Webhook failed', 'Eng', 'Error', '5h ago'],
                ['Trial started', 'Growth', 'New', 'Yesterday'],
              ].map((row, index, rows) => (
                <div
                  key={row[0]}
                  className={cn(tableRowFull, index === rows.length - 1 && 'border-b-0')}
                >
                  {row.map((cell) => (
                    <span key={cell}>{cell}</span>
                  ))}
                </div>
              ))}
            </div>
          </>
        ) : null}

        {page === 'reports' ? (
          <>
            <header className="mb-4 flex items-end justify-between gap-3">
              <div>
                <p className="text-[12px] font-650 text-muted">Reports</p>
                <h2 className="mt-0.5 text-[22px] tracking-[-0.03em]">Performance</h2>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  className={cn(filterBtn, 'border-[#c7b6ff] bg-[#f5f1ff] text-[#5b35d5]')}
                >
                  Weekly
                </button>
                <button type="button" className={filterBtn}>
                  Monthly
                </button>
              </div>
            </header>
            <div className="mb-[14px] grid grid-cols-3 gap-2.5 max-560:grid-cols-1">
              <article className={cardClass}>
                <small className="mb-1.5 block text-11 text-muted">Sessions</small>
                <strong className="block text-xl tracking-[-0.03em]">86.2k</strong>
                <em className="mt-1.5 inline-block text-[11.5px] font-bold not-italic text-[#067647]">
                  +4.1%
                </em>
              </article>
              <article className={cardClass}>
                <small className="mb-1.5 block text-11 text-muted">Bounce rate</small>
                <strong className="block text-xl tracking-[-0.03em]">31%</strong>
                <em className="mt-1.5 inline-block text-[11.5px] font-bold not-italic text-[#067647]">
                  -2.4%
                </em>
              </article>
              <article className={cn(cardClass, 'border-[rgba(16,185,129,0.35)] bg-[linear-gradient(180deg,#f0fdf4,#fff)]')}>
                <small className="mb-1.5 block text-11 text-muted">NPS</small>
                <strong className="block text-xl tracking-[-0.03em]">62</strong>
                <em className="mt-1.5 inline-block text-[11.5px] font-bold not-italic text-[#067647]">
                  Healthy
                </em>
              </article>
            </div>
            <div className={cn(chartClass, 'h-[200px]')} />
            <div className={chartClass} />
          </>
        ) : null}

        {page === 'settings' ? (
          <>
            <header className="mb-4 flex items-end justify-between gap-3">
              <div>
                <p className="text-[12px] font-650 text-muted">Settings</p>
                <h2 className="mt-0.5 text-[22px] tracking-[-0.03em]">Project preferences</h2>
              </div>
              <div className="flex gap-2">
                <button type="button" className="h-[34px] rounded-[9px] border-0 bg-ink px-3 text-12.5 font-semibold text-white">
                  Save changes
                </button>
              </div>
            </header>
            <div className="grid max-w-[420px] gap-3">
              <label className="grid gap-1.5">
                <span className="text-12.5 font-650 text-[#344054]">Display name</span>
                <input
                  defaultValue={projectName}
                  className="h-[38px] rounded-[9px] border border-[#d0d5dd] bg-white px-3 text-[13px] text-[#101828]"
                />
              </label>
              <label className="grid gap-1.5">
                <span className="text-12.5 font-650 text-[#344054]">Timezone</span>
                <select
                  defaultValue="utc"
                  className="h-[38px] rounded-[9px] border border-[#d0d5dd] bg-white px-3 text-[13px] text-[#101828]"
                >
                  <option value="utc">UTC</option>
                  <option value="pkt">Asia/Karachi</option>
                  <option value="est">America/New_York</option>
                </select>
              </label>
              <label className={checkLabel}>
                <input type="checkbox" defaultChecked className="h-4 w-4 accent-brand" />
                <span className="!text-[13px] !font-[550] !text-[#344054]">
                  Send weekly digest emails
                </span>
              </label>
              <label className={checkLabel}>
                <input type="checkbox" className="h-4 w-4 accent-brand" />
                <span className="!text-[13px] !font-[550] !text-[#344054]">
                  Enable dark mode by default
                </span>
              </label>
            </div>
          </>
        ) : null}
      </main>
    </div>
  )
}

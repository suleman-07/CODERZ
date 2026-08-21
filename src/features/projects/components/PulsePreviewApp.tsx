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
    <div className="workspace__fake-app">
      <aside aria-label="App navigation">
        <strong>{projectName}</strong>
        {PAGES.map((item) => (
          <button
            key={item.id}
            type="button"
            className={cn(page === item.id && 'is-active')}
            onClick={() => goTo(item.id)}
          >
            {item.label}
          </button>
        ))}
      </aside>

      <main>
        <nav className="workspace__fake-mobile-nav" aria-label="Mobile pages">
          {PAGES.map((item) => (
            <button
              key={item.id}
              type="button"
              className={cn(page === item.id && 'is-active')}
              onClick={() => goTo(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {page === 'overview' ? (
          <>
            <header>
              <div>
                <p>Analytics</p>
                <h2>Welcome back</h2>
              </div>
              <div className="workspace__fake-filters">
                <button
                  type="button"
                  className={cn(range === '7d' && 'is-selected')}
                  onClick={() => setRange('7d')}
                >
                  Last 7 days
                </button>
                <button
                  type="button"
                  className={cn(range === '30d' && 'is-selected')}
                  onClick={() => setRange('30d')}
                >
                  Last 30 days
                </button>
                <button type="button" className="is-primary">
                  New item
                </button>
              </div>
            </header>
            <div className="workspace__fake-cards">
              <article>
                <small>Active users</small>
                <strong>{range === '7d' ? '12.4k' : '38.1k'}</strong>
                <em>+8.2%</em>
              </article>
              <article className="is-healthy">
                <small>Conversion</small>
                <strong>3.8%</strong>
                <em>Healthy</em>
              </article>
              <article>
                <small>Revenue</small>
                <strong>{range === '7d' ? '$48k' : '$162k'}</strong>
                <em>+12%</em>
              </article>
            </div>
            <div className="workspace__fake-chart" />
            <div className="workspace__fake-table">
              <div>
                <span>Activity</span>
                <span>Status</span>
                <span>Time</span>
              </div>
              <div>
                <span>Signup from Acme</span>
                <span>New</span>
                <span>2m ago</span>
              </div>
              <div>
                <span>Invoice paid</span>
                <span>Done</span>
                <span>14m ago</span>
              </div>
              <div>
                <span>Seat invited</span>
                <span>Pending</span>
                <span>1h ago</span>
              </div>
            </div>
          </>
        ) : null}

        {page === 'activity' ? (
          <>
            <header>
              <div>
                <p>Activity</p>
                <h2>Live events</h2>
              </div>
              <div className="workspace__fake-filters">
                <button type="button" className="is-selected">
                  All teams
                </button>
                <button type="button" className="is-primary">
                  Export
                </button>
              </div>
            </header>
            <div className="workspace__fake-table workspace__fake-table--full">
              <div>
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
              ].map((row) => (
                <div key={row[0]}>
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
            <header>
              <div>
                <p>Reports</p>
                <h2>Performance</h2>
              </div>
              <div className="workspace__fake-filters">
                <button type="button" className="is-selected">
                  Weekly
                </button>
                <button type="button">Monthly</button>
              </div>
            </header>
            <div className="workspace__fake-cards">
              <article>
                <small>Sessions</small>
                <strong>86.2k</strong>
                <em>+4.1%</em>
              </article>
              <article>
                <small>Bounce rate</small>
                <strong>31%</strong>
                <em>-2.4%</em>
              </article>
              <article className="is-healthy">
                <small>NPS</small>
                <strong>62</strong>
                <em>Healthy</em>
              </article>
            </div>
            <div className="workspace__fake-chart workspace__fake-chart--tall" />
            <div className="workspace__fake-chart" />
          </>
        ) : null}

        {page === 'settings' ? (
          <>
            <header>
              <div>
                <p>Settings</p>
                <h2>Project preferences</h2>
              </div>
              <div className="workspace__fake-filters">
                <button type="button" className="is-primary">
                  Save changes
                </button>
              </div>
            </header>
            <div className="workspace__fake-settings">
              <label>
                <span>Display name</span>
                <input defaultValue={projectName} />
              </label>
              <label>
                <span>Timezone</span>
                <select defaultValue="utc">
                  <option value="utc">UTC</option>
                  <option value="pkt">Asia/Karachi</option>
                  <option value="est">America/New_York</option>
                </select>
              </label>
              <label className="workspace__fake-check">
                <input type="checkbox" defaultChecked />
                <span>Send weekly digest emails</span>
              </label>
              <label className="workspace__fake-check">
                <input type="checkbox" />
                <span>Enable dark mode by default</span>
              </label>
            </div>
          </>
        ) : null}
      </main>
    </div>
  )
}

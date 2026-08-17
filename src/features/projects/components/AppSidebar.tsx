import { Link, NavLink, useSearchParams } from 'react-router-dom'
import {
  Bell,
  ChevronsLeft,
  ChevronsRight,
  Database,
  FolderKanban,
  Globe,
  LayoutDashboard,
  LayoutTemplate,
  Plug,
  Settings,
  Sparkles,
  Users,
} from 'lucide-react'
import { UserAccountMenu } from '@/features/projects/components/UserAccountMenu'
import { useSettings } from '@/features/settings/hooks/useSettings'
import { cn } from '@/shared/lib/cn'

interface AppSidebarProps {
  collapsed: boolean
  onToggle: () => void
}

export function AppSidebar({ collapsed, onToggle }: AppSidebarProps) {
  const [params] = useSearchParams()
  const tab = params.get('tab')
  const { settings } = useSettings()
  const isPro = settings.billing.plan === 'pro'

  return (
    <aside className={cn('app-sidebar', collapsed && 'is-collapsed')}>
      <div className="app-sidebar__chrome">
        <Link to="/app" className="app-sidebar__brand" title="Flokana Home">
          <span className="app-sidebar__brand-mark" aria-hidden="true">
            ⁂
          </span>
          <span className="app-sidebar__brand-name">Flokana</span>
        </Link>
        <button
          type="button"
          className="app-sidebar__collapse"
          onClick={onToggle}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          title={collapsed ? 'Expand sidebar (⌘B)' : 'Collapse sidebar (⌘B)'}
        >
          {collapsed ? <ChevronsRight size={15} /> : <ChevronsLeft size={15} />}
        </button>
      </div>

      <nav className="app-sidebar__nav" aria-label="Main">
        <NavLink
          to="/app"
          end
          className={({ isActive }) =>
            cn('app-sidebar__link', isActive && !tab && 'is-active')
          }
          title="Dashboard"
        >
          <LayoutDashboard size={17} aria-hidden="true" />
          <span className="app-sidebar__text">Dashboard</span>
        </NavLink>

        <NavLink
          to="/app/projects"
          end
          className={({ isActive }) =>
            cn('app-sidebar__link', isActive && 'is-active')
          }
          title="Projects"
        >
          <FolderKanban size={17} aria-hidden="true" />
          <span className="app-sidebar__text">Projects</span>
        </NavLink>

        <NavLink
          to="/app/templates"
          className={({ isActive }) =>
            cn('app-sidebar__link', isActive && 'is-active')
          }
          title="Templates"
        >
          <LayoutTemplate size={17} aria-hidden="true" />
          <span className="app-sidebar__text">Templates</span>
        </NavLink>

        <NavLink
          to="/app/connectors"
          className={({ isActive }) =>
            cn('app-sidebar__link', isActive && 'is-active')
          }
          title="Connectors"
        >
          <Plug size={17} aria-hidden="true" />
          <span className="app-sidebar__text">Connectors</span>
        </NavLink>

        <Link
          to="/app?tab=domain"
          className={cn('app-sidebar__link', tab === 'domain' && 'is-active')}
          title="Domain"
        >
          <Globe size={17} aria-hidden="true" />
          <span className="app-sidebar__text">Domain</span>
        </Link>

        <Link
          to="/app?tab=database"
          className={cn('app-sidebar__link', tab === 'database' && 'is-active')}
          title="Database"
        >
          <Database size={17} aria-hidden="true" />
          <span className="app-sidebar__text">Database</span>
        </Link>

        <NavLink
          to="/app/team"
          className={({ isActive }) =>
            cn('app-sidebar__link', isActive && 'is-active')
          }
          title="Team"
        >
          <Users size={17} aria-hidden="true" />
          <span className="app-sidebar__text">Team</span>
        </NavLink>
      </nav>

      <div className="app-sidebar__footer">
        {collapsed ? (
          <Link
            to="/app/settings?section=billing"
            className="app-sidebar__upgrade-mini"
            title={isPro ? 'Billing' : 'Upgrade to Pro'}
          >
            <Sparkles size={15} aria-hidden="true" />
          </Link>
        ) : (
          <div className="app-sidebar__upgrade">
            <div className="app-sidebar__upgrade-icon" aria-hidden="true">
              <Sparkles size={15} />
            </div>
            <div className="app-sidebar__upgrade-copy">
              <strong>{isPro ? 'Pro plan' : 'Upgrade to Pro'}</strong>
              <p>
                {isPro
                  ? `${settings.billing.creditsLeft} credits left this month.`
                  : 'More credits, private projects, and priority builds.'}
              </p>
            </div>
            <Link to="/app/settings?section=billing" className="app-sidebar__upgrade-btn">
              {isPro ? 'Manage' : 'Upgrade'}
            </Link>
          </div>
        )}

        <div className="app-sidebar__utility">
          <button
            type="button"
            className="app-sidebar__util-btn"
            title="Inbox"
          >
            <Bell size={16} aria-hidden="true" />
            <span className="app-sidebar__text">Inbox</span>
            <i className="app-sidebar__badge" aria-label="2 unread">
              2
            </i>
          </button>
          <NavLink
            to="/app/settings"
            className={({ isActive }) =>
              cn('app-sidebar__util-btn', isActive && 'is-active')
            }
            title="Settings"
          >
            <Settings size={16} aria-hidden="true" />
            <span className="app-sidebar__text">Settings</span>
          </NavLink>
        </div>

        <UserAccountMenu collapsed={collapsed} />
      </div>
    </aside>
  )
}

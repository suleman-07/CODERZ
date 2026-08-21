import { Link, NavLink, useSearchParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import {
  ChevronsLeft,
  ChevronsRight,
  Database,
  FolderKanban,
  Globe,
  LayoutDashboard,
  LayoutTemplate,
  LifeBuoy,
  Plug,
  CreditCard,
  Coins,
  Settings,
  Sparkles,
  Users,
} from 'lucide-react'
import { UserAccountMenu } from '@/features/projects/components/UserAccountMenu'
import { useSettings } from '@/features/settings/hooks/useSettings'
import { loadTickets } from '@/features/support/lib/storage'
import {
  SUPPORT_CHANGED_EVENT,
  SUPPORT_STORAGE_KEY,
} from '@/features/support/types'
import { cn } from '@/shared/lib/cn'

interface AppSidebarProps {
  collapsed: boolean
  onToggle: () => void
}

function navItemClass(collapsed: boolean, isActive: boolean) {
  return cn(
    'relative flex w-full min-h-[32px] cursor-pointer items-center gap-2 rounded-[9px] border-0 bg-transparent px-2.5 py-1.5 text-left text-[13px] font-medium text-body transition-[background,color] duration-150 ease-[ease]',
    '[&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-muted [&_svg]:transition-[color] [&_svg]:duration-150',
    'hover:bg-lavender hover:text-brand-dark hover:[&_svg]:text-brand',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[rgba(109,75,240,0.35)]',
    'compact:min-h-[30px]',
    collapsed && 'mx-auto h-9 min-h-9 w-10 justify-center px-0',
    isActive &&
      'bg-lavender font-semibold text-brand-dark [&_svg]:text-brand before:absolute before:top-[7px] before:bottom-[7px] before:left-0 before:w-[3px] before:rounded-full before:bg-brand-grad before:content-[\'\']',
    isActive && collapsed && 'before:left-[2px]',
  )
}

export function AppSidebar({ collapsed, onToggle }: AppSidebarProps) {
  const [params] = useSearchParams()
  const tab = params.get('tab')
  const { settings } = useSettings()
  const isPro = settings.billing.plan === 'pro'
  const [ticketCount, setTicketCount] = useState(() => {
    try {
      return loadTickets().length
    } catch {
      return 0
    }
  })

  useEffect(() => {
    const refresh = () => {
      try {
        setTicketCount(loadTickets().length)
      } catch {
        setTicketCount(0)
      }
    }

    window.addEventListener(SUPPORT_CHANGED_EVENT, refresh)
    const onStorage = (event: StorageEvent) => {
      if (event.key === SUPPORT_STORAGE_KEY) refresh()
    }
    window.addEventListener('storage', onStorage)

    return () => {
      window.removeEventListener(SUPPORT_CHANGED_EVENT, refresh)
      window.removeEventListener('storage', onStorage)
    }
  }, [])

  return (
    <aside
      className={cn(
        'sticky top-0 flex h-screen w-[236px] shrink-0 flex-col gap-2 overflow-hidden border-r border-line px-2.5 py-2.5 backdrop-blur-[16px] transition-[width] duration-[240ms] ease-[ease]',
        'bg-[linear-gradient(180deg,rgba(244,241,255,0.55)_0%,rgba(255,255,255,0.92)_120px),rgba(255,255,255,0.92)]',
        'has-data-user-menu-open:z-40 has-data-user-menu-open:overflow-visible',
        'dark:border-line dark:bg-[#121a2b] dark:bg-none dark:text-ink',
        'max-960:relative max-960:h-auto max-960:max-h-none max-960:w-full max-960:overflow-visible max-960:border-r-0 max-960:border-b max-960:border-line',
        collapsed && 'w-[64px] items-stretch px-2 max-960:w-full',
      )}
    >
      <div
        className={cn(
          'flex min-h-8 items-center justify-between gap-1.5',
          collapsed && 'flex-col gap-2 max-960:flex-row',
        )}
      >
        <Link
          to="/app"
          className="inline-flex min-w-0 items-center gap-2 rounded-[9px] p-0.5"
          title="Coderz Home"
        >
          <span
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[9px] bg-brand-grad text-[12px] text-white shadow-brand"
            aria-hidden="true"
          >
            ⁂
          </span>
          <span
            className={cn(
              'whitespace-nowrap text-[14px] font-bold tracking-[-0.03em] text-ink',
              collapsed && 'hidden',
            )}
          >
            Coderz
          </span>
        </Link>
        <button
          type="button"
          className="inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-[7px] border border-line bg-white text-muted transition-[background,color,border-color] duration-150 ease-[ease] hover:border-[#ddd4ff] hover:bg-lavender hover:text-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[rgba(109,75,240,0.35)] max-960:hidden"
          onClick={onToggle}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          title={collapsed ? 'Expand sidebar (⌘B)' : 'Collapse sidebar (⌘B)'}
        >
          {collapsed ? <ChevronsRight size={14} /> : <ChevronsLeft size={14} />}
        </button>
      </div>

      <nav
        className="grid min-h-0 flex-1 content-start gap-px overflow-y-auto pt-0.5"
        aria-label="Main"
      >
        <NavLink
          to="/app"
          end
          className={({ isActive }) => navItemClass(collapsed, isActive && !tab)}
          title="Dashboard"
        >
          <LayoutDashboard size={16} aria-hidden="true" />
          <span className={cn('whitespace-nowrap leading-[1.2]', collapsed && 'hidden')}>
            Dashboard
          </span>
        </NavLink>

        <NavLink
          to="/app/projects"
          end
          className={({ isActive }) => navItemClass(collapsed, isActive)}
          title="Projects"
        >
          <FolderKanban size={16} aria-hidden="true" />
          <span className={cn('whitespace-nowrap leading-[1.2]', collapsed && 'hidden')}>
            Projects
          </span>
        </NavLink>

        <NavLink
          to="/app/templates"
          className={({ isActive }) => navItemClass(collapsed, isActive)}
          title="Templates"
        >
          <LayoutTemplate size={16} aria-hidden="true" />
          <span className={cn('whitespace-nowrap leading-[1.2]', collapsed && 'hidden')}>
            Templates
          </span>
        </NavLink>

        <NavLink
          to="/app/connectors"
          className={({ isActive }) => navItemClass(collapsed, isActive)}
          title="Connectors"
        >
          <Plug size={16} aria-hidden="true" />
          <span className={cn('whitespace-nowrap leading-[1.2]', collapsed && 'hidden')}>
            Connectors
          </span>
        </NavLink>

        <Link
          to="/app?tab=domain"
          className={navItemClass(collapsed, tab === 'domain')}
          title="Domain"
        >
          <Globe size={16} aria-hidden="true" />
          <span className={cn('whitespace-nowrap leading-[1.2]', collapsed && 'hidden')}>
            Domain
          </span>
        </Link>

        <Link
          to="/app?tab=database"
          className={navItemClass(collapsed, tab === 'database')}
          title="Database"
        >
          <Database size={16} aria-hidden="true" />
          <span className={cn('whitespace-nowrap leading-[1.2]', collapsed && 'hidden')}>
            Database
          </span>
        </Link>

        <NavLink
          to="/app/team"
          className={({ isActive }) => navItemClass(collapsed, isActive)}
          title="Team"
        >
          <Users size={16} aria-hidden="true" />
          <span className={cn('whitespace-nowrap leading-[1.2]', collapsed && 'hidden')}>
            Team
          </span>
        </NavLink>

        <NavLink
          to="/app/plans"
          className={({ isActive }) => navItemClass(collapsed, isActive)}
          title="Plans"
        >
          <CreditCard size={16} aria-hidden="true" />
          <span className={cn('whitespace-nowrap leading-[1.2]', collapsed && 'hidden')}>
            Plans
          </span>
        </NavLink>

        <NavLink
          to="/app/credits"
          className={({ isActive }) => navItemClass(collapsed, isActive)}
          title="Credit usage"
        >
          <Coins size={16} aria-hidden="true" />
          <span className={cn('whitespace-nowrap leading-[1.2]', collapsed && 'hidden')}>
            Credit usage
          </span>
        </NavLink>

        <NavLink
          to="/app/support"
          className={({ isActive }) => navItemClass(collapsed, isActive)}
          title="Help & Support"
        >
          <span className="relative inline-flex shrink-0">
            <LifeBuoy size={16} aria-hidden="true" />
            {collapsed && ticketCount > 0 ? (
              <span className="absolute -top-1 -right-1 grid min-w-[13px] place-items-center rounded-full bg-brand-grad px-[3px] text-[8.5px] font-bold leading-none text-white">
                {ticketCount > 99 ? '99+' : ticketCount}
              </span>
            ) : null}
          </span>
          <span
            className={cn(
              'flex min-w-0 flex-1 items-center justify-between gap-1.5 whitespace-nowrap leading-[1.2]',
              collapsed && 'hidden',
            )}
          >
            Help & Support
            {ticketCount > 0 ? (
              <span className="inline-flex h-4 min-w-4 shrink-0 items-center justify-center rounded-full bg-[rgba(109,75,240,0.1)] px-1 text-[10px] font-bold tabular-nums text-brand-dark">
                {ticketCount > 99 ? '99+' : ticketCount}
              </span>
            ) : null}
          </span>
        </NavLink>
      </nav>

      <div className="relative z-30 mt-auto grid gap-1.5 overflow-visible border-t border-line pt-2">
        {collapsed ? (
          <Link
            to="/app/plans"
            className="mx-auto inline-flex h-9 w-10 cursor-pointer items-center justify-center rounded-[9px] border border-[#e7e0ff] bg-[radial-gradient(40px_24px_at_80%_0%,rgba(230,75,180,0.16),transparent_70%),linear-gradient(160deg,#f7f4ff,#fff)] text-brand transition-[border-color,color] duration-150 ease-[ease] hover:border-[#d2c6ff] hover:text-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[rgba(109,75,240,0.35)]"
            title={isPro ? 'Plans' : 'Upgrade to Builder'}
          >
            <Sparkles size={14} aria-hidden="true" />
          </Link>
        ) : (
          <div className="grid grid-cols-[auto_1fr] gap-x-2 gap-y-1.5 rounded-[12px] border border-[#e7e0ff] bg-[radial-gradient(120px_60px_at_100%_0%,rgba(230,75,180,0.12),transparent_70%),linear-gradient(160deg,#f7f4ff,#fff)] p-2.5">
            <div
              className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-[#e7e0ff] bg-white text-brand"
              aria-hidden="true"
            >
              <Sparkles size={13} />
            </div>
            <div>
              <strong className="block text-[12px] text-ink">
                {isPro ? 'Builder plan' : 'Upgrade to Builder'}
              </strong>
              <p className="mt-0.5 text-[10.5px] leading-[1.35] text-muted">
                {isPro
                  ? `${settings.billing.creditsLeft} credits left this month.`
                  : 'More credits, private projects, and priority builds.'}
              </p>
            </div>
            <Link
              to="/app/plans"
              className="col-span-full inline-flex cursor-pointer items-center justify-center rounded-[8px] border-0 bg-brand-grad px-2 py-1.5 text-[11.5px] font-650 text-white no-underline transition-[filter] duration-150 ease-[ease] hover:brightness-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[rgba(109,75,240,0.35)]"
            >
              {isPro ? 'Manage' : 'Upgrade'}
            </Link>
          </div>
        )}

        <div className="grid gap-px">
          <NavLink
            to="/app/settings"
            className={({ isActive }) => navItemClass(collapsed, isActive)}
            title="Settings"
          >
            <Settings size={15} aria-hidden="true" />
            <span className={cn('whitespace-nowrap leading-[1.2]', collapsed && 'hidden')}>
              Settings
            </span>
          </NavLink>
        </div>

        <UserAccountMenu collapsed={collapsed} />
      </div>
    </aside>
  )
}

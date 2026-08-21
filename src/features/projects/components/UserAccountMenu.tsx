import { useEffect, useId, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  BookOpen,
  ChevronRight,
  ChevronsUpDown,
  CircleHelp,
  ExternalLink,
  LayoutGrid,
  LogOut,
  Sparkles,
  SlidersHorizontal,
  UserRound,
} from 'lucide-react'
import { useAuth } from '@/features/auth'
import { getInitials } from '@/features/settings/constants/defaults'
import { useSettings } from '@/features/settings/hooks/useSettings'
import { cn } from '@/shared/lib/cn'

interface UserAccountMenuProps {
  collapsed: boolean
}

const menuItemClass =
  'flex w-full cursor-pointer items-center gap-2 rounded-lg border-none bg-transparent px-2 py-1.5 text-left text-[13px] text-ink no-underline transition-[background] duration-150 ease-[ease] hover:bg-lavender dark:hover:bg-[#1a2336] [&_svg:first-child]:shrink-0 [&_svg:first-child]:text-muted'

export function UserAccountMenu({ collapsed }: UserAccountMenuProps) {
  const navigate = useNavigate()
  const menuId = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const { user, logout } = useAuth()
  const { settings } = useSettings()

  const displayName = user
    ? `${user.firstName}${user.lastName ? ` ${user.lastName.charAt(0)}` : ''}`.trim() ||
      user.email
    : settings.profile.name
  const initials =
    getInitials(
      user
        ? `${user.firstName} ${user.lastName}`.trim() || user.email
        : settings.profile.name,
    ) || 'IA'
  const isPro = settings.billing.plan === 'pro'
  const credits = settings.billing.creditsLeft

  useEffect(() => {
    if (!open) return

    const onPointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const close = () => setOpen(false)

  const handleSignOut = () => {
    close()
    logout()
    navigate('/login', { replace: true })
  }

  const renderAvatar = () =>
    settings.profile.avatarDataUrl ? (
      <img
        className="h-7 w-7 shrink-0 rounded-full object-cover p-0"
        src={settings.profile.avatarDataUrl}
        alt=""
      />
    ) : (
      <span
        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(145deg,#1f2a44,#0e1b3d)] text-[10px] font-bold text-white"
        aria-hidden="true"
      >
        {initials}
      </span>
    )

  return (
    <div
      ref={rootRef}
      className="relative"
      {...(open ? { 'data-user-menu-open': '' } : {})}
    >
      {open ? (
        <div
          id={menuId}
          className={cn(
            'absolute bottom-[calc(100%+8px)] left-0 right-0 z-50 w-full min-w-[240px] rounded-[14px] border border-line bg-white p-1 shadow-[0_18px_40px_rgba(109,75,240,0.12),0_2px_8px_rgba(16,24,40,0.06)]',
            'dark:border-[#243049] dark:bg-[#121a2b] dark:shadow-[0_18px_40px_rgba(0,0,0,0.35),0_2px_8px_rgba(0,0,0,0.2)]',
            collapsed && 'right-auto w-[280px]',
          )}
          role="menu"
          aria-label="Account menu"
        >
          <div className="flex items-center gap-2 px-2 pb-1.5 pt-1">
            {renderAvatar()}
            <div className="grid min-w-0 flex-1 gap-0">
              <strong className="overflow-hidden text-ellipsis whitespace-nowrap text-[13px] leading-[1.2]">
                {displayName}
              </strong>
              <small className="text-11 text-muted">Personal</small>
            </div>
            <ChevronsUpDown size={15} className="shrink-0 text-muted" aria-hidden="true" />
          </div>

          <div className="mx-1 mb-1 grid gap-1 rounded-[10px] border border-[#ddd4ff] bg-[linear-gradient(135deg,rgba(244,241,255,0.95),rgba(255,240,246,0.7))] px-2.5 py-2 dark:border-[rgba(109,75,240,0.35)] dark:bg-[linear-gradient(135deg,rgba(109,75,240,0.18),rgba(255,77,160,0.1))]">
            <div className="flex items-center justify-between gap-2 text-[13px] font-650 text-navy">
              <span>{isPro ? 'Pro' : 'Free'}</span>
              <Link
                to="/app/settings?section=billing"
                className="inline-flex h-6 items-center justify-center rounded-lg bg-brand-grad px-2.5 text-[12px] font-650 text-white no-underline transition-[filter] duration-150 ease-[ease] hover:brightness-[1.03] dark:filter-none"
                role="menuitem"
                onClick={close}
              >
                {isPro ? 'Manage' : 'Upgrade'}
              </Link>
            </div>
            <Link
              to="/app/settings?section=billing"
              className="mx-[-2px] flex items-center justify-between gap-2 rounded-[7px] px-1.5 py-1 text-12.5 text-ink no-underline transition-[background] duration-150 ease-[ease] hover:bg-[rgba(255,255,255,0.7)] hover:text-ink dark:hover:bg-[#1a2336]"
              role="menuitem"
              onClick={close}
            >
              <span className="inline-flex items-center gap-[5px] text-body [&_svg]:text-brand">
                <Sparkles size={14} aria-hidden="true" />
                Credits
                <CircleHelp size={13} aria-hidden="true" />
              </span>
              <span className="inline-flex items-center gap-0.5 font-[550] text-muted">
                {credits}
                <ChevronRight size={14} aria-hidden="true" />
              </span>
            </Link>
          </div>

          <div className="grid gap-0 p-0">
            <Link
              to="/app/settings?section=profile"
              className={menuItemClass}
              role="menuitem"
              onClick={close}
            >
              <UserRound size={16} aria-hidden="true" />
              Account
            </Link>
            <Link
              to="/app/settings?section=appearance"
              className={menuItemClass}
              role="menuitem"
              onClick={close}
            >
              <LayoutGrid size={16} aria-hidden="true" />
              Personalization
            </Link>
            <Link
              to="/app/settings"
              className={menuItemClass}
              role="menuitem"
              onClick={close}
            >
              <SlidersHorizontal size={16} aria-hidden="true" />
              Settings
            </Link>
          </div>

          <div className="mx-2 my-0.5 h-px bg-line" />

          <div className="grid gap-0 p-0">
            <a href="/#contact" className={menuItemClass} role="menuitem" onClick={close}>
              <CircleHelp size={16} aria-hidden="true" />
              Get help
              <ExternalLink size={13} className="ml-auto text-faint" aria-hidden="true" />
            </a>
            <a href="/pricing" className={menuItemClass} role="menuitem" onClick={close}>
              <BookOpen size={16} aria-hidden="true" />
              Docs
              <ExternalLink size={13} className="ml-auto text-faint" aria-hidden="true" />
            </a>
          </div>

          <div className="mx-2 my-0.5 h-px bg-line" />

          <button
            type="button"
            className={cn(
              menuItemClass,
              'text-[#e11d48] hover:bg-[#fff1f2] [&_svg]:text-[#e11d48] dark:hover:bg-[rgba(225,29,72,0.12)]',
            )}
            role="menuitem"
            onClick={handleSignOut}
          >
            <LogOut size={16} aria-hidden="true" />
            Sign out
          </button>
        </div>
      ) : null}

      <button
        type="button"
        className={cn(
          'flex w-full cursor-pointer items-center gap-2 rounded-[11px] border border-line bg-white p-1.5 text-left text-inherit transition-[border-color,background] duration-150 ease-[ease]',
          'hover:border-[#ddd4ff] hover:bg-lavender',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[rgba(109,75,240,0.35)]',
          'dark:border-line dark:bg-[#121a2b] dark:text-ink',
          open && 'border-[#ddd4ff] bg-lavender',
          collapsed && 'mx-auto h-10 w-10 justify-center rounded-[11px] p-0',
        )}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        title="Account menu"
        onClick={() => setOpen((value) => !value)}
      >
        {renderAvatar()}
        <span className={cn('grid min-w-0 flex-1 gap-0', collapsed && 'hidden')}>
          <strong className="overflow-hidden text-ellipsis whitespace-nowrap text-[12px] leading-[1.2]">
            {displayName}
          </strong>
          <small className="text-[10.5px] text-muted">{settings.profile.email}</small>
        </span>
        <ChevronsUpDown
          size={13}
          className={cn(
            'shrink-0 text-faint transition-transform duration-[180ms] ease-[ease]',
            open && 'rotate-180',
          )}
          aria-hidden="true"
        />
      </button>
    </div>
  )
}

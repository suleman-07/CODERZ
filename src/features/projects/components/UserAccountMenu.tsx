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
        className="app-sidebar__avatar app-sidebar__avatar--image"
        src={settings.profile.avatarDataUrl}
        alt=""
      />
    ) : (
      <span className="app-sidebar__avatar" aria-hidden="true">
        {initials}
      </span>
    )

  return (
    <div
      ref={rootRef}
      className={cn('user-menu', open && 'is-open', collapsed && 'is-collapsed')}
    >
      {open ? (
        <div
          id={menuId}
          className="user-menu__panel"
          role="menu"
          aria-label="Account menu"
        >
          <div className="user-menu__header">
            {renderAvatar()}
            <div className="user-menu__identity">
              <strong>{displayName}</strong>
              <small>Personal</small>
            </div>
            <ChevronsUpDown size={15} className="user-menu__switch" aria-hidden="true" />
          </div>

          <div className="user-menu__plan">
            <div className="user-menu__plan-row">
              <span>{isPro ? 'Pro' : 'Free'}</span>
              <Link
                to="/app/settings?section=billing"
                className="user-menu__upgrade"
                role="menuitem"
                onClick={close}
              >
                {isPro ? 'Manage' : 'Upgrade'}
              </Link>
            </div>
            <Link
              to="/app/settings?section=billing"
              className="user-menu__credits"
              role="menuitem"
              onClick={close}
            >
              <span className="user-menu__credits-label">
                <Sparkles size={14} aria-hidden="true" />
                Credits
                <CircleHelp size={13} aria-hidden="true" />
              </span>
              <span className="user-menu__credits-value">
                {credits}
                <ChevronRight size={14} aria-hidden="true" />
              </span>
            </Link>
          </div>

          <div className="user-menu__group">
            <Link
              to="/app/settings?section=profile"
              className="user-menu__item"
              role="menuitem"
              onClick={close}
            >
              <UserRound size={16} aria-hidden="true" />
              Account
            </Link>
            <Link
              to="/app/settings?section=appearance"
              className="user-menu__item"
              role="menuitem"
              onClick={close}
            >
              <LayoutGrid size={16} aria-hidden="true" />
              Personalization
            </Link>
            <Link
              to="/app/settings"
              className="user-menu__item"
              role="menuitem"
              onClick={close}
            >
              <SlidersHorizontal size={16} aria-hidden="true" />
              Settings
            </Link>
          </div>

          <div className="user-menu__divider" />

          <div className="user-menu__group">
            <a href="/#contact" className="user-menu__item" role="menuitem" onClick={close}>
              <CircleHelp size={16} aria-hidden="true" />
              Get help
              <ExternalLink size={13} className="user-menu__external" aria-hidden="true" />
            </a>
            <a href="/pricing" className="user-menu__item" role="menuitem" onClick={close}>
              <BookOpen size={16} aria-hidden="true" />
              Docs
              <ExternalLink size={13} className="user-menu__external" aria-hidden="true" />
            </a>
          </div>

          <div className="user-menu__divider" />

          <button
            type="button"
            className="user-menu__item user-menu__item--danger"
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
        className={cn('app-sidebar__user', open && 'is-open')}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        title="Account menu"
        onClick={() => setOpen((value) => !value)}
      >
        {renderAvatar()}
        <span className="app-sidebar__user-meta">
          <strong>{displayName}</strong>
          <small>{settings.profile.email}</small>
        </span>
        <ChevronsUpDown
          size={14}
          className={cn('app-sidebar__chevron', open && 'is-open')}
          aria-hidden="true"
        />
      </button>
    </div>
  )
}

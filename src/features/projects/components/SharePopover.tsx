import { useEffect, useState, type FormEvent } from 'react'
import { Check, ChevronDown, Link2, UserPlus } from 'lucide-react'
import { useAuth } from '@/features/auth'
import { useSettings } from '@/features/settings/hooks/useSettings'
import { getInitials } from '@/features/settings/constants/defaults'
import { cn } from '@/shared/lib/cn'

type AccessLevel = 'edit' | 'view'

interface SharePopoverProps {
  shareUrl: string
  onClose: () => void
  onSharePreview?: () => void
}

interface InvitedPerson {
  email: string
  role: AccessLevel
}

function RoleSelect({
  value,
  open,
  onToggle,
  onChange,
  options,
}: {
  value: string
  open: boolean
  onToggle: () => void
  onChange: (value: string) => void
  options: Array<{ value: string; label: string }>
}) {
  const label = options.find((item) => item.value === value)?.label ?? value

  return (
    <div className="workspace__share-pop-role">
      <button
        type="button"
        className="workspace__share-pop-select"
        aria-expanded={open}
        onClick={onToggle}
      >
        {label}
        <ChevronDown size={13} strokeWidth={2} />
      </button>
      {open ? (
        <div className="workspace__share-pop-menu" role="listbox">
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              role="option"
              aria-selected={option.value === value}
              className={cn(option.value === value && 'is-active')}
              onClick={() => onChange(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}

export function SharePopover({
  shareUrl,
  onClose,
  onSharePreview,
}: SharePopoverProps) {
  const { user } = useAuth()
  const { settings } = useSettings()

  const email = user?.email ?? 'imi.ashiq@gmail.com'
  const initials =
    getInitials(
      user
        ? `${user.firstName} ${user.lastName}`.trim() || user.email
        : settings.profile.name || email,
    ) || 'IA'

  const [inviteEmail, setInviteEmail] = useState('')
  const [inviteRole, setInviteRole] = useState<AccessLevel>('edit')
  const [linkRole, setLinkRole] = useState<AccessLevel | 'disabled'>('edit')
  const [menu, setMenu] = useState<'invite' | 'link' | string | null>(null)
  const [people, setPeople] = useState<InvitedPerson[]>([])
  const [copied, setCopied] = useState(false)
  const [sent, setSent] = useState(false)

  useEffect(() => {
    function onPointerDown(event: MouseEvent) {
      const target = event.target as Element | null
      if (!target?.closest('.workspace__share')) onClose()
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [onClose])

  async function copyInviteLink() {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1400)
    } catch {
      setCopied(false)
    }
  }

  function invite(event: FormEvent) {
    event.preventDefault()
    const value = inviteEmail.trim().toLowerCase()
    if (!value.includes('@')) return

    setPeople((list) => {
      const exists = list.some((person) => person.email === value)
      if (exists) {
        return list.map((person) =>
          person.email === value ? { ...person, role: inviteRole } : person,
        )
      }
      return [...list, { email: value, role: inviteRole }]
    })
    setInviteEmail('')
    setMenu(null)
    setSent(true)
    window.setTimeout(() => setSent(false), 1400)
  }

  return (
    <div
      className="workspace__share-pop"
      role="dialog"
      aria-label="Share project"
    >
      <header className="workspace__share-pop-head">
        <h3>Share project</h3>
        <button
          type="button"
          className="workspace__share-pop-copy-link"
          onClick={copyInviteLink}
        >
          {copied ? <Check size={14} /> : <Link2 size={14} />}
          {copied ? 'Copied' : 'Copy invite link'}
        </button>
      </header>

      <form className="workspace__share-pop-invite" onSubmit={invite}>
        <div className="workspace__share-pop-invite-box">
          <input
            type="email"
            value={inviteEmail}
            onChange={(event) => setInviteEmail(event.target.value)}
            placeholder="Invite by email"
            autoComplete="email"
            aria-label="Invite by email"
          />
          <RoleSelect
            value={inviteRole}
            open={menu === 'invite'}
            options={[
              { value: 'edit', label: 'Can edit' },
              { value: 'view', label: 'Can view' },
            ]}
            onToggle={() =>
              setMenu((current) => (current === 'invite' ? null : 'invite'))
            }
            onChange={(value) => {
              setInviteRole(value as AccessLevel)
              setMenu(null)
            }}
          />
        </div>
        <button
          type="submit"
          className="workspace__share-pop-invite-btn"
          disabled={!inviteEmail.trim()}
        >
          Invite
        </button>
      </form>

      {sent ? <p className="workspace__share-pop-hint">Invite sent</p> : null}

      <div className="workspace__share-pop-list">
        <div className="workspace__share-pop-row">
          <div className="workspace__share-pop-row-main">
            <span className="workspace__share-pop-icon" aria-hidden="true">
              <UserPlus size={16} strokeWidth={1.75} />
            </span>
            <span className="workspace__share-pop-name">
              Anyone with the invite link
            </span>
          </div>
          <RoleSelect
            value={linkRole}
            open={menu === 'link'}
            options={[
              { value: 'edit', label: 'Can edit' },
              { value: 'view', label: 'Can view' },
              { value: 'disabled', label: 'Disabled' },
            ]}
            onToggle={() =>
              setMenu((current) => (current === 'link' ? null : 'link'))
            }
            onChange={(value) => {
              setLinkRole(value as AccessLevel | 'disabled')
              setMenu(null)
            }}
          />
        </div>

        <div className="workspace__share-pop-row">
          <div className="workspace__share-pop-row-main">
            <span className="workspace__share-pop-avatar" aria-hidden="true">
              {settings.profile.avatarDataUrl ? (
                <img src={settings.profile.avatarDataUrl} alt="" />
              ) : (
                initials
              )}
            </span>
            <span className="workspace__share-pop-name">
              {email} <em>(You)</em>
            </span>
          </div>
          <span className="workspace__share-pop-owner">Owner</span>
        </div>

        {people.map((person) => (
          <div key={person.email} className="workspace__share-pop-row">
            <div className="workspace__share-pop-row-main">
              <span
                className="workspace__share-pop-avatar workspace__share-pop-avatar--pending"
                aria-hidden="true"
              >
                {person.email.slice(0, 2).toUpperCase()}
              </span>
              <span className="workspace__share-pop-name">{person.email}</span>
            </div>
            <RoleSelect
              value={person.role}
              open={menu === person.email}
              options={[
                { value: 'edit', label: 'Can edit' },
                { value: 'view', label: 'Can view' },
              ]}
              onToggle={() =>
                setMenu((current) =>
                  current === person.email ? null : person.email,
                )
              }
              onChange={(value) => {
                setPeople((list) =>
                  list.map((item) =>
                    item.email === person.email
                      ? { ...item, role: value as AccessLevel }
                      : item,
                  ),
                )
                setMenu(null)
              }}
            />
          </div>
        ))}
      </div>

      <div className="workspace__share-pop-footer">
        <button
          type="button"
          className="workspace__share-pop-preview"
          onClick={onSharePreview}
        >
          Share preview
        </button>
      </div>
    </div>
  )
}

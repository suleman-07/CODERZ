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
  inInviteBox,
}: {
  value: string
  open: boolean
  onToggle: () => void
  onChange: (value: string) => void
  options: Array<{ value: string; label: string }>
  inInviteBox?: boolean
}) {
  const label = options.find((item) => item.value === value)?.label ?? value

  return (
    <div className="relative shrink-0">
      <button
        type="button"
        className={cn(
          'inline-flex h-[30px] cursor-pointer items-center gap-0.5 whitespace-nowrap rounded-lg border-0 bg-transparent pl-2 pr-1.5 text-12.5 font-[550] text-[#667085]',
          'hover:bg-[#f2f4f7] hover:text-[#344054]',
          open && 'bg-[#f2f4f7] text-[#344054]',
          inInviteBox && 'font-semibold text-[#475467]',
        )}
        aria-expanded={open}
        onClick={onToggle}
      >
        {label}
        <ChevronDown size={13} strokeWidth={2} />
      </button>
      {open ? (
        <div
          className="absolute top-[calc(100%+4px)] right-0 z-[5] grid min-w-[132px] gap-0.5 rounded-[11px] border border-[#eaecf0] bg-white p-[5px] shadow-[0_12px_28px_rgba(16,24,40,0.12)]"
          role="listbox"
        >
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              role="option"
              aria-selected={option.value === value}
              className={cn(
                'block w-full cursor-pointer rounded-[7px] border-0 bg-transparent px-2.5 py-2 text-left text-12.5 font-[550] text-[#101828] hover:bg-[#f2f4f7]',
                option.value === value && 'bg-[#f3f1ff] font-650 text-[#5b35d5]',
              )}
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
      if (!target?.closest('[data-share-root]')) onClose()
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
      className="absolute top-[calc(100%+8px)] right-0 z-40 grid w-[400px] gap-[14px] rounded-2xl border border-[#e8eaef] bg-white p-4 shadow-[0_0_0_1px_rgba(16,24,40,0.02),0_20px_48px_rgba(16,24,40,0.12)]"
      role="dialog"
      aria-label="Share project"
    >
      <header className="flex items-center justify-between gap-3">
        <h3 className="m-0 text-[15px] font-bold tracking-[-0.025em] text-[#101828]">
          Share project
        </h3>
        <button
          type="button"
          className="inline-flex cursor-pointer items-center gap-1.5 border-0 bg-transparent p-0 text-12.5 font-[550] text-[#667085] hover:text-[#344054]"
          onClick={copyInviteLink}
        >
          {copied ? <Check size={14} /> : <Link2 size={14} />}
          {copied ? 'Copied' : 'Copy invite link'}
        </button>
      </header>

      <form className="grid grid-cols-[minmax(0,1fr)_auto] gap-2" onSubmit={invite}>
        <div className="flex h-10 min-w-0 items-center rounded-[10px] border border-[#d0d5dd] bg-white py-0 pr-1 pl-3 transition-[border-color,box-shadow] duration-150 ease-[ease] focus-within:border-[rgba(147,154,255,0.75)] focus-within:shadow-[0_0_0_3px_rgba(147,154,255,0.16)]">
          <input
            type="email"
            value={inviteEmail}
            onChange={(event) => setInviteEmail(event.target.value)}
            placeholder="Invite by email"
            autoComplete="email"
            aria-label="Invite by email"
            className="h-full min-w-0 flex-1 border-0 bg-transparent text-[13px] text-[#101828] outline-none placeholder:text-[#98a2b3]"
          />
          <RoleSelect
            value={inviteRole}
            open={menu === 'invite'}
            inInviteBox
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
          className="h-10 min-w-[76px] cursor-pointer rounded-[10px] border-0 bg-[#939aff] px-4 text-[13px] font-650 text-white transition-[background,opacity] duration-150 ease-[ease] hover:enabled:bg-[#7f87f5] disabled:cursor-default disabled:opacity-50"
          disabled={!inviteEmail.trim()}
        >
          Invite
        </button>
      </form>

      {sent ? (
        <p className="mt-[-6px] mb-0 text-[12px] font-semibold text-[#027a48]">Invite sent</p>
      ) : null}

      <div className="grid gap-0.5">
        <div className="flex min-h-[42px] items-center justify-between gap-3 px-0.5 py-1">
          <div className="flex min-w-0 items-center gap-[11px]">
            <span
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#f2f4f7] text-[#475467]"
              aria-hidden="true"
            >
              <UserPlus size={16} strokeWidth={1.75} />
            </span>
            <span className="overflow-hidden text-ellipsis whitespace-nowrap text-[13px] font-[550] text-[#101828]">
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

        <div className="flex min-h-[42px] items-center justify-between gap-3 px-0.5 py-1">
          <div className="flex min-w-0 items-center gap-[11px]">
            <span
              className="grid h-8 w-8 shrink-0 place-items-center overflow-hidden rounded-full bg-[linear-gradient(145deg,#efe9ff,#ddd2ff)] text-11 font-bold text-[#5b35d5] [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
              aria-hidden="true"
            >
              {settings.profile.avatarDataUrl ? (
                <img src={settings.profile.avatarDataUrl} alt="" />
              ) : (
                initials
              )}
            </span>
            <span className="overflow-hidden text-ellipsis whitespace-nowrap text-[13px] font-[550] text-[#101828]">
              {email} <em className="font-medium not-italic text-[#667085]">(You)</em>
            </span>
          </div>
          <span className="shrink-0 text-[13px] font-medium text-[#98a2b3]">Owner</span>
        </div>

        {people.map((person) => (
          <div
            key={person.email}
            className="flex min-h-[42px] items-center justify-between gap-3 px-0.5 py-1"
          >
            <div className="flex min-w-0 items-center gap-[11px]">
              <span
                className="grid h-8 w-8 shrink-0 place-items-center overflow-hidden rounded-full bg-[#f2f4f7] text-11 font-bold text-[#667085]"
                aria-hidden="true"
              >
                {person.email.slice(0, 2).toUpperCase()}
              </span>
              <span className="overflow-hidden text-ellipsis whitespace-nowrap text-[13px] font-[550] text-[#101828]">
                {person.email}
              </span>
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

      <div className="border-t border-[#eaecf0] pt-2.5">
        <button
          type="button"
          className="flex h-10 w-full cursor-pointer items-center justify-center rounded-[10px] border border-[#d0d5dd] bg-white text-[13px] font-semibold text-[#101828] transition-[background,border-color] duration-150 ease-[ease] hover:border-[#98a2b3] hover:bg-[#f9fafb]"
          onClick={onSharePreview}
        >
          Share preview
        </button>
      </div>
    </div>
  )
}

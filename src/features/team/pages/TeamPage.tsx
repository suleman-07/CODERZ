import { type FormEvent, useMemo, useState } from 'react'
import {
  Check,
  Copy,
  MailPlus,
  RefreshCw,
  Trash2,
} from 'lucide-react'
import {
  getInitials,
  ROLE_LABELS,
  ROLE_OPTIONS,
} from '@/features/team/constants/defaults'
import { useTeam } from '@/features/team/hooks/useTeam'
import type { TeamRole } from '@/features/team/types'
import { useSettings } from '@/features/settings/hooks/useSettings'
import { cn } from '@/shared/lib/cn'

function formatDate(iso: string) {
  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(iso))
}

export function TeamPage() {
  const { team, persist } = useTeam()
  const { settings } = useSettings()
  const [email, setEmail] = useState('')
  const [role, setRole] = useState<Exclude<TeamRole, 'owner'>>('editor')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [copied, setCopied] = useState(false)

  const inviteLink = useMemo(
    () =>
      `${window.location.origin}/app/team?join=${team.name
        .toLowerCase()
        .replace(/\s+/g, '-')}`,
    [team.name],
  )

  const pendingInvites = team.invites.filter((invite) => invite.status === 'pending')

  const showNotice = (message: string) => {
    setNotice(message)
    window.setTimeout(() => setNotice(''), 2200)
  }

  const handleInvite = (event: FormEvent) => {
    event.preventDefault()
    const normalized = email.trim().toLowerCase()

    if (!normalized.includes('@')) {
      setError('Enter a valid email address.')
      return
    }
    if (team.members.some((m) => m.email.toLowerCase() === normalized)) {
      setError('That person is already on the team.')
      return
    }
    if (
      team.invites.some(
        (invite) =>
          invite.email.toLowerCase() === normalized && invite.status === 'pending',
      )
    ) {
      setError('An invite is already pending for this email.')
      return
    }

    persist({
      ...team,
      invites: [
        {
          id: `inv-${Date.now().toString(36)}`,
          email: normalized,
          role,
          status: 'pending',
          invitedAt: new Date().toISOString(),
        },
        ...team.invites,
      ],
    })
    setEmail('')
    setRole('editor')
    setError('')
    showNotice(`Invite sent to ${normalized}.`)
  }

  const updateMemberRole = (id: string, nextRole: TeamRole) => {
    if (nextRole === 'owner') return
    persist({
      ...team,
      members: team.members.map((member) =>
        member.id === id && member.role !== 'owner'
          ? { ...member, role: nextRole }
          : member,
      ),
    })
    showNotice('Role updated.')
  }

  const removeMember = (id: string) => {
    const member = team.members.find((item) => item.id === id)
    if (!member || member.role === 'owner') return
    persist({
      ...team,
      members: team.members.filter((item) => item.id !== id),
    })
    showNotice(`${member.name} removed.`)
  }

  const revokeInvite = (id: string) => {
    persist({
      ...team,
      invites: team.invites.filter((invite) => invite.id !== id),
    })
    showNotice('Invite revoked.')
  }

  const resendInvite = (id: string) => {
    persist({
      ...team,
      invites: team.invites.map((invite) =>
        invite.id === id
          ? { ...invite, invitedAt: new Date().toISOString(), status: 'pending' }
          : invite,
      ),
    })
    showNotice('Invite resent.')
  }

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(inviteLink)
      setCopied(true)
      showNotice('Invite link copied.')
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      setError('Could not copy invite link.')
    }
  }

  const teamField =
    'grid gap-1.5 [&>span]:text-[12.5px] [&>span]:font-650 [&>span]:text-ink'
  const teamControl =
    'h-11 w-full rounded-[11px] border border-line bg-white px-3 font-[inherit] text-[13.5px] text-ink focus:border-[rgba(109,75,240,0.45)] focus:shadow-[0_0_0_3px_var(--lavender-glow)] focus:outline-none'
  const teamItem =
    'grid grid-cols-[auto_1fr_auto_auto] items-center gap-3 border-b border-line px-4 py-[14px] last:border-b-0 hover:bg-[#fbfaff] max-820:grid-cols-[auto_1fr_auto]'
  const teamAvatar =
    'inline-flex size-10 items-center justify-center rounded-brand object-cover text-xs font-bold text-white'
  const teamAvatarNavy = `${teamAvatar} bg-[linear-gradient(145deg,#1f2a44,#0e1b3d)]`
  const teamAvatarWarm = `${teamAvatar} bg-[linear-gradient(145deg,#f7b955,#f79009)]`
  const teamBody =
    'min-w-0 [&_strong]:flex [&_strong]:items-center [&_strong]:gap-2 [&_strong]:text-sm [&_strong]:text-ink [&_strong_em]:rounded-full [&_strong_em]:bg-lavender [&_strong_em]:px-[7px] [&_strong_em]:py-0.5 [&_strong_em]:text-[11px] [&_strong_em]:font-bold [&_strong_em]:not-italic [&_strong_em]:text-brand-dark [&_p]:mt-0.5 [&_p]:truncate [&_p]:text-[12.5px] [&_p]:text-muted'
  const teamActions =
    'inline-flex items-center justify-end gap-1.5 max-820:col-span-full max-820:justify-start'
  const teamActionBtn =
    'inline-flex h-[34px] cursor-pointer items-center gap-[5px] rounded-[9px] border border-line bg-white px-2.5 text-xs font-650 text-ink hover:border-[#ddd4ff] hover:bg-lavender hover:text-brand-dark'
  const teamDangerBtn =
    'inline-flex h-[34px] w-[34px] cursor-pointer items-center justify-center rounded-[9px] border border-line bg-white p-0 text-muted hover:border-[#fecdca] hover:bg-[#fef3f2] hover:text-[#b42318]'
  const teamList =
    'm-0 list-none overflow-hidden rounded-[16px] border border-line bg-white p-0'
  const teamBlockHead =
    'mb-3 flex items-center gap-2 [&_h2]:text-base [&_h2]:tracking-[-0.02em] [&_h2]:text-ink [&_span]:inline-flex [&_span]:h-[22px] [&_span]:min-w-[22px] [&_span]:items-center [&_span]:justify-center [&_span]:rounded-full [&_span]:bg-lavender [&_span]:px-[7px] [&_span]:text-[11.5px] [&_span]:font-bold [&_span]:text-brand-dark'

  return (
    <div className="mx-auto max-w-[920px] px-7 pb-[72px] pt-9 max-820:px-4 max-820:pb-16 max-820:pt-7">
      <header className="mb-[22px] flex items-end justify-between gap-5 max-820:flex-col max-820:items-start">
        <div>
          <p className="mb-2 text-xs font-bold tracking-[0.04em] uppercase text-brand">
            Collaboration
          </p>
          <h1 className="text-[clamp(28px,3.5vw,36px)] tracking-[-0.03em] text-ink">Team</h1>
          <p className="mt-2 max-w-[46ch] text-[15px] leading-[1.5] text-body">
            Invite teammates to build, review, and ship Flokana projects together.
          </p>
        </div>
        <div className="flex shrink-0 gap-[14px] text-[13px] text-muted [&_strong]:font-bold [&_strong]:text-ink">
          <span>
            <strong>{team.members.length}</strong> members
          </span>
          <span>
            <strong>{pendingInvites.length}</strong> pending
          </span>
        </div>
      </header>

      {(error || notice) && (
        <div
          className={cn(
            'mb-[14px] rounded-[11px] px-3 py-2.5 text-[13px] font-[550]',
            error
              ? 'border border-[#fecdca] bg-[#fef3f2] text-[#b42318]'
              : 'border border-[#abefc6] bg-[#ecfdf3] text-[#027a48]',
          )}
          role="status"
        >
          {error || notice}
        </div>
      )}

      <section className="rounded-[18px] border border-[#e7e0ff] bg-[radial-gradient(180px_90px_at_100%_0%,rgba(230,75,180,0.1),transparent_70%),#fff] p-[18px] shadow-[0_1px_2px_rgba(16,24,40,0.03)]">
        <form onSubmit={handleInvite}>
          <div className="grid grid-cols-[1fr_150px_auto] items-end gap-2.5 max-820:grid-cols-1">
            <label className={teamField}>
              <span>Email</span>
              <input
                className={teamControl}
                type="email"
                value={email}
                placeholder="teammate@company.com"
                onChange={(event) => {
                  setEmail(event.target.value)
                  if (error) setError('')
                }}
              />
            </label>
            <label className={teamField}>
              <span>Role</span>
              <select
                className={teamControl}
                value={role}
                onChange={(event) =>
                  setRole(event.target.value as Exclude<TeamRole, 'owner'>)
                }
              >
                {ROLE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {ROLE_LABELS[option]}
                  </option>
                ))}
              </select>
            </label>
            <button
              type="submit"
              className="inline-flex h-11 cursor-pointer items-center justify-center gap-[7px] whitespace-nowrap rounded-[11px] border-0 bg-brand-grad px-4 text-[13.5px] font-650 text-white hover:brightness-[1.03]"
            >
              <MailPlus size={16} aria-hidden="true" />
              Send invite
            </button>
          </div>
        </form>

        <div className="mt-[14px] flex items-center justify-between gap-3 border-t border-[#efeafc] pt-[14px] max-820:flex-col max-820:items-stretch">
          <div>
            <span className="block text-xs font-650 text-ink">Or share invite link</span>
            <code
              className="mt-[3px] block max-w-[520px] overflow-hidden text-ellipsis whitespace-nowrap font-mono text-xs text-muted max-820:max-w-full"
              title={inviteLink}
            >
              {inviteLink}
            </code>
          </div>
          <button
            type="button"
            className={cn(
              'inline-flex h-[34px] shrink-0 cursor-pointer items-center gap-1.5 rounded-[9px] border border-line bg-white px-3 text-[12.5px] font-650 text-ink hover:border-[#ddd4ff] hover:bg-lavender hover:text-brand-dark',
              copied && 'border-[#abefc6] bg-[#ecfdf3] text-[#027a48]',
            )}
            onClick={copyLink}
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      </section>

      {pendingInvites.length > 0 && (
        <section className="mt-7">
          <div className={teamBlockHead}>
            <h2>Pending invites</h2>
            <span>{pendingInvites.length}</span>
          </div>
          <ul className={teamList}>
            {pendingInvites.map((invite) => (
              <li
                key={invite.id}
                className={`${teamItem} bg-[linear-gradient(90deg,#fffaf3,#fff)]`}
              >
                <span className={teamAvatarWarm}>
                  {getInitials(invite.email)}
                </span>
                <div className={teamBody}>
                  <strong>{invite.email}</strong>
                  <p>
                    {ROLE_LABELS[invite.role]} · {formatDate(invite.invitedAt)}
                  </p>
                </div>
                <span className="inline-flex h-7 items-center rounded-full border border-[#f9e4c4] bg-[#fffaeb] px-2.5 text-xs font-650 text-[#b54708]">
                  Pending
                </span>
                <div className={teamActions}>
                  <button
                    type="button"
                    className={teamActionBtn}
                    onClick={() => resendInvite(invite.id)}
                  >
                    <RefreshCw size={14} />
                    Resend
                  </button>
                  <button
                    type="button"
                    className={teamDangerBtn}
                    onClick={() => revokeInvite(invite.id)}
                    aria-label={`Revoke ${invite.email}`}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-7">
        <div className={teamBlockHead}>
          <h2>Members</h2>
          <span>{team.members.length}</span>
        </div>
        <ul className={teamList}>
          {team.members.map((member) => {
            const isOwner = member.role === 'owner'
            const isYou = member.email === settings.profile.email
            const displayName = isYou ? settings.profile.name : member.name
            const avatar = isYou
              ? settings.profile.avatarDataUrl
              : member.avatarDataUrl

            return (
              <li key={member.id} className={teamItem}>
                {avatar ? (
                  <img className={teamAvatarNavy} src={avatar} alt="" />
                ) : (
                  <span className={teamAvatarNavy}>{getInitials(displayName)}</span>
                )}
                <div className={teamBody}>
                  <strong>
                    {displayName}
                    {isYou ? <em>You</em> : null}
                  </strong>
                  <p>{member.email}</p>
                </div>

                {isOwner ? (
                  <span className="inline-flex h-7 items-center rounded-full border border-[#ddd4ff] bg-lavender px-2.5 text-xs font-650 text-brand-dark">
                    Owner
                  </span>
                ) : (
                  <select
                    className="h-[34px] w-[120px] rounded-[9px] border border-line bg-white px-3 font-[inherit] text-[12.5px] font-semibold text-ink focus:border-[rgba(109,75,240,0.45)] focus:shadow-[0_0_0_3px_var(--lavender-glow)] focus:outline-none"
                    value={member.role}
                    onChange={(event) =>
                      updateMemberRole(member.id, event.target.value as TeamRole)
                    }
                    aria-label={`Role for ${displayName}`}
                  >
                    {ROLE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {ROLE_LABELS[option]}
                      </option>
                    ))}
                  </select>
                )}

                <div className={teamActions}>
                  {!isOwner ? (
                    <button
                      type="button"
                      className={teamDangerBtn}
                      onClick={() => removeMember(member.id)}
                      aria-label={`Remove ${displayName}`}
                    >
                      <Trash2 size={14} />
                    </button>
                  ) : (
                    <span className="size-[34px]" />
                  )}
                </div>
              </li>
            )
          })}
        </ul>
      </section>
    </div>
  )
}

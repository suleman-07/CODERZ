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

  return (
    <div className="team-page">
      <header className="team-page__header">
        <div>
          <p className="team-page__eyebrow">Collaboration</p>
          <h1>Team</h1>
          <p className="team-page__lead">
            Invite teammates to build, review, and ship Flokana projects together.
          </p>
        </div>
        <div className="team-page__meta">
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
          className={cn('team-banner', error ? 'is-error' : 'is-success')}
          role="status"
        >
          {error || notice}
        </div>
      )}

      <section className="team-composer">
        <form className="team-composer__form" onSubmit={handleInvite}>
          <div className="team-composer__fields">
            <label className="team-field">
              <span>Email</span>
              <input
                type="email"
                value={email}
                placeholder="teammate@company.com"
                onChange={(event) => {
                  setEmail(event.target.value)
                  if (error) setError('')
                }}
              />
            </label>
            <label className="team-field team-field--role">
              <span>Role</span>
              <select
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
            <button type="submit" className="team-composer__submit">
              <MailPlus size={16} aria-hidden="true" />
              Send invite
            </button>
          </div>
        </form>

        <div className="team-composer__link">
          <div>
            <span>Or share invite link</span>
            <code title={inviteLink}>{inviteLink}</code>
          </div>
          <button
            type="button"
            className={cn('team-copy', copied && 'is-copied')}
            onClick={copyLink}
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      </section>

      {pendingInvites.length > 0 && (
        <section className="team-block">
          <div className="team-block__head">
            <h2>Pending invites</h2>
            <span>{pendingInvites.length}</span>
          </div>
          <ul className="team-list">
            {pendingInvites.map((invite) => (
              <li key={invite.id} className="team-item team-item--pending">
                <span className="team-item__avatar team-item__avatar--warm">
                  {getInitials(invite.email)}
                </span>
                <div className="team-item__body">
                  <strong>{invite.email}</strong>
                  <p>
                    {ROLE_LABELS[invite.role]} · {formatDate(invite.invitedAt)}
                  </p>
                </div>
                <span className="team-item__badge">Pending</span>
                <div className="team-item__actions">
                  <button type="button" onClick={() => resendInvite(invite.id)}>
                    <RefreshCw size={14} />
                    Resend
                  </button>
                  <button
                    type="button"
                    className="is-danger"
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

      <section className="team-block">
        <div className="team-block__head">
          <h2>Members</h2>
          <span>{team.members.length}</span>
        </div>
        <ul className="team-list">
          {team.members.map((member) => {
            const isOwner = member.role === 'owner'
            const isYou = member.email === settings.profile.email
            const displayName = isYou ? settings.profile.name : member.name
            const avatar = isYou
              ? settings.profile.avatarDataUrl
              : member.avatarDataUrl

            return (
              <li key={member.id} className="team-item">
                {avatar ? (
                  <img className="team-item__avatar" src={avatar} alt="" />
                ) : (
                  <span className="team-item__avatar">
                    {getInitials(displayName)}
                  </span>
                )}
                <div className="team-item__body">
                  <strong>
                    {displayName}
                    {isYou ? <em>You</em> : null}
                  </strong>
                  <p>{member.email}</p>
                </div>

                {isOwner ? (
                  <span className="team-item__badge team-item__badge--role">
                    Owner
                  </span>
                ) : (
                  <select
                    className="team-item__role"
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

                <div className="team-item__actions">
                  {!isOwner ? (
                    <button
                      type="button"
                      className="is-danger"
                      onClick={() => removeMember(member.id)}
                      aria-label={`Remove ${displayName}`}
                    >
                      <Trash2 size={14} />
                    </button>
                  ) : (
                    <span className="team-item__spacer" />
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

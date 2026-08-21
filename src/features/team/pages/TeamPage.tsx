import { type FormEvent, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  Check,
  ChevronRight,
  Copy,
  Eye,
  FolderKanban,
  MailPlus,
  Pencil,
  RefreshCw,
  Shield,
  Trash2,
  Users,
} from 'lucide-react'
import { MOCK_PROJECTS } from '@/features/projects/constants/projects'
import type { Project, ProjectStatus } from '@/features/projects/types'
import {
  getInitials,
  ROLE_LABELS,
  ROLE_OPTIONS,
} from '@/features/team/constants/defaults'
import { useTeam } from '@/features/team/hooks/useTeam'
import type { TeamInvite, TeamMember, TeamRole } from '@/features/team/types'
import { useSettings } from '@/features/settings/hooks/useSettings'
import { ThemeSelect } from '@/features/support/components/ThemeSelect'
import { cn } from '@/shared/lib/cn'

function formatDate(iso: string) {
  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(iso))
}

type AssignableRole = Exclude<TeamRole, 'owner'>

type AccessStatus = 'active' | 'inviting' | 'solo' | 'empty'

interface ProjectActivityRow {
  project: Project
  members: TeamMember[]
  invites: TeamInvite[]
  owners: number
  editors: number
  viewers: number
  /** Single role shown in the activity table (varies by project). */
  displayRole: TeamRole
  accessStatus: AccessStatus
}

function displayRoleFor(members: TeamMember[]): TeamRole {
  if (members.some((m) => m.role === 'editor')) return 'editor'
  if (members.some((m) => m.role === 'viewer')) return 'viewer'
  if (members.some((m) => m.role === 'owner')) return 'owner'
  return 'owner'
}

const DISPLAY_ROLE_META: Record<
  TeamRole,
  { label: string; className: string; icon: typeof Shield }
> = {
  owner: {
    label: 'Owner',
    className: 'border-[#ddd4ff] bg-lavender text-brand-dark',
    icon: Shield,
  },
  editor: {
    label: 'Editor',
    className: 'border-line bg-white text-ink dark:bg-[#1a2438]',
    icon: Pencil,
  },
  viewer: {
    label: 'Viewer',
    className: 'border-line bg-white text-ink dark:bg-[#1a2438]',
    icon: Eye,
  },
}

const PROJECT_STATUS_META: Record<
  ProjectStatus,
  { label: string; className: string }
> = {
  published: {
    label: 'Published',
    className: 'border-[#abefc6] bg-[#ecfdf3] text-[#027a48]',
  },
  building: {
    label: 'Building',
    className: 'border-[#b2ddff] bg-[#eff8ff] text-[#175cd3]',
  },
  draft: {
    label: 'Draft',
    className: 'border-line bg-soft text-muted',
  },
}

const ACCESS_STATUS_META: Record<
  AccessStatus,
  { label: string; className: string }
> = {
  active: {
    label: 'Active',
    className: 'border-[#abefc6] bg-[#ecfdf3] text-[#027a48]',
  },
  inviting: {
    label: 'Inviting',
    className: 'border-[#f9e4c4] bg-[#fffaeb] text-[#b54708]',
  },
  solo: {
    label: 'Solo',
    className: 'border-[#ddd4ff] bg-lavender text-brand-dark',
  },
  empty: {
    label: 'No access yet',
    className: 'border-line bg-soft text-muted',
  },
}

const TONE_BG: Record<Project['previewTone'], string> = {
  lavender: 'from-[#f4f1ff] to-[#ebe4ff]',
  mint: 'from-[#ecfdf5] to-[#d1fae5]',
  sunset: 'from-[#fff7ed] to-[#ffedd5]',
  ocean: 'from-[#eff8ff] to-[#dbeafe]',
  sand: 'from-[#fffaeb] to-[#fef3c7]',
}

function accessStatusFor(members: TeamMember[], invites: TeamInvite[]): AccessStatus {
  if (invites.length > 0) return 'inviting'
  if (members.length === 0) return 'empty'
  if (members.length === 1) return 'solo'
  return 'active'
}

export function TeamPage() {
  const { team, persist } = useTeam()
  const { settings } = useSettings()
  const [email, setEmail] = useState('')
  const [role, setRole] = useState<AssignableRole>('editor')
  const [projectId, setProjectId] = useState(MOCK_PROJECTS[0]?.id ?? '')
  const [focusedProjectId, setFocusedProjectId] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [copied, setCopied] = useState(false)

  const availableProjects = useMemo(() => MOCK_PROJECTS, [])

  const projectOptions = useMemo(
    () => availableProjects.map((p) => [p.id, p.name] as const),
    [availableProjects],
  )

  const roleOptions = useMemo(
    () => ROLE_OPTIONS.map((option) => [option, ROLE_LABELS[option]] as const),
    [],
  )

  const projectNameById = useMemo(
    () => new Map(MOCK_PROJECTS.map((p) => [p.id, p.name])),
    [],
  )

  const selectedProject = availableProjects.find((p) => p.id === projectId)

  const inviteLink = useMemo(() => {
    const teamSlug = team.name.toLowerCase().replace(/\s+/g, '-')
    const base = `${window.location.origin}/app/team?join=${teamSlug}`
    return projectId ? `${base}&project=${projectId}` : base
  }, [team.name, projectId])

  const pendingInvites = useMemo(
    () => team.invites.filter((invite) => invite.status === 'pending'),
    [team.invites],
  )

  const activityRows = useMemo((): ProjectActivityRow[] => {
    return availableProjects.map((project) => {
      const members = team.members.filter((m) => m.projectId === project.id)
      const invites = pendingInvites.filter((i) => i.projectId === project.id)
      return {
        project,
        members,
        invites,
        owners: members.filter((m) => m.role === 'owner').length,
        editors: members.filter((m) => m.role === 'editor').length,
        viewers: members.filter((m) => m.role === 'viewer').length,
        displayRole: displayRoleFor(members),
        accessStatus: accessStatusFor(members, invites),
      }
    })
  }, [availableProjects, pendingInvites, team.members])

  const uniqueMemberCount = useMemo(
    () => new Set(team.members.map((m) => m.email.toLowerCase())).size,
    [team.members],
  )

  const focusedRow = useMemo(
    () => activityRows.find((row) => row.project.id === focusedProjectId) ?? null,
    [activityRows, focusedProjectId],
  )

  const showNotice = (message: string) => {
    setNotice(message)
    window.setTimeout(() => setNotice(''), 2200)
  }

  const openProject = (id: string) => {
    setFocusedProjectId(id)
    setProjectId(id)
    setError('')
  }

  const handleInvite = (event: FormEvent) => {
    event.preventDefault()
    const normalized = email.trim().toLowerCase()

    if (!projectId) {
      setError('Select a project for this invite.')
      return
    }
    if (!normalized.includes('@')) {
      setError('Enter a valid email address.')
      return
    }
    if (
      team.members.some(
        (m) => m.email.toLowerCase() === normalized && m.projectId === projectId,
      )
    ) {
      const existing = team.members.find(
        (m) => m.email.toLowerCase() === normalized && m.projectId === projectId,
      )
      setError(
        existing?.role === 'owner'
          ? 'That person is already the project owner (full access).'
          : 'That person already has access to this project.',
      )
      return
    }
    if (
      team.invites.some(
        (invite) =>
          invite.email.toLowerCase() === normalized &&
          invite.projectId === projectId &&
          invite.status === 'pending',
      )
    ) {
      setError('An invite is already pending for this email on this project.')
      return
    }

    const projectLabel = projectNameById.get(projectId) ?? 'project'
    persist({
      ...team,
      invites: [
        {
          id: `inv-${Date.now().toString(36)}`,
          email: normalized,
          role,
          projectId,
          status: 'pending',
          invitedAt: new Date().toISOString(),
        },
        ...team.invites,
      ],
    })
    setEmail('')
    setRole('editor')
    setError('')
    setFocusedProjectId(projectId)
    showNotice(`Invite sent to ${normalized} for ${projectLabel}.`)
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
    const projectLabel = projectNameById.get(member.projectId) ?? 'project'
    persist({
      ...team,
      members: team.members.filter((item) => item.id !== id),
    })
    showNotice(`${member.name} removed from ${projectLabel}.`)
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
    if (!projectId) {
      setError('Select a project before copying the invite link.')
      return
    }
    try {
      await navigator.clipboard.writeText(inviteLink)
      setCopied(true)
      showNotice('Project invite link copied.')
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      setError('Could not copy invite link.')
    }
  }

  const teamField =
    'grid gap-1.5 [&>span]:text-[12.5px] [&>span]:font-650 [&>span]:text-ink'
  const teamItem =
    'grid grid-cols-[auto_1fr_auto_auto] items-center gap-3 border-b border-line px-4 py-[14px] last:border-b-0 hover:bg-[#fbfaff] max-820:grid-cols-[auto_1fr_auto] dark:hover:bg-[rgba(109,75,240,0.08)]'
  const teamAvatar =
    'inline-flex size-10 items-center justify-center rounded-brand object-cover text-xs font-bold text-white'
  const teamAvatarNavy = `${teamAvatar} bg-[linear-gradient(145deg,#1f2a44,#0e1b3d)]`
  const teamAvatarWarm = `${teamAvatar} bg-[linear-gradient(145deg,#f7b955,#f79009)]`
  const teamBody =
    'min-w-0 [&_strong]:flex [&_strong]:items-center [&_strong]:gap-2 [&_strong]:text-sm [&_strong]:text-ink [&_strong_em]:rounded-full [&_strong_em]:bg-lavender [&_strong_em]:px-[7px] [&_strong_em]:py-0.5 [&_strong_em]:text-[11px] [&_strong_em]:font-bold [&_strong_em]:not-italic [&_strong_em]:text-brand-dark [&_p]:mt-0.5 [&_p]:truncate [&_p]:text-[12.5px] [&_p]:text-muted'
  const teamActions =
    'inline-flex items-center justify-end gap-1.5 max-820:col-span-full max-820:justify-start'
  const teamActionBtn =
    'inline-flex h-[34px] cursor-pointer items-center gap-[5px] rounded-[9px] border border-line bg-white px-2.5 text-xs font-650 text-ink hover:border-[#ddd4ff] hover:bg-lavender hover:text-brand-dark dark:bg-[#121a2b]'
  const teamDangerBtn =
    'inline-flex h-[34px] w-[34px] cursor-pointer items-center justify-center rounded-[9px] border border-line bg-white p-0 text-muted hover:border-[#fecdca] hover:bg-[#fef3f2] hover:text-[#b42318] dark:bg-[#121a2b]'
  const roleSelectWrap = 'w-[128px] max-820:w-full'
  const th =
    'px-4 py-3 text-left text-[11px] font-semibold tracking-[0.04em] text-muted uppercase'
  const td = 'px-4 py-3.5 align-middle'

  return (
    <div className="mx-auto max-w-[1080px] px-7 pb-[72px] pt-9 max-820:px-4 max-820:pb-16 max-820:pt-7">
      <header className="mb-[22px] flex items-end justify-between gap-5 max-820:flex-col max-820:items-start">
        <div>
          <p className="mb-2 text-xs font-bold tracking-[0.04em] uppercase text-brand">
            Collaboration
          </p>
          <h1 className="text-[clamp(28px,3.5vw,36px)] tracking-[-0.03em] text-ink">Team</h1>
          <p className="mt-2 max-w-[52ch] text-[15px] leading-[1.5] text-body">
            Invite by project, track access across every app, and open a project to manage
            members and roles.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-x-[14px] gap-y-1 text-[13px] text-muted [&_strong]:font-bold [&_strong]:text-ink">
          <span>
            <strong>{availableProjects.length}</strong> projects
          </span>
          <span>
            <strong>{uniqueMemberCount}</strong> people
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

      <section className="rounded-[18px] border border-[#e7e0ff] bg-[radial-gradient(180px_90px_at_100%_0%,rgba(230,75,180,0.1),transparent_70%),#fff] p-[18px] shadow-[0_1px_2px_rgba(16,24,40,0.03)] dark:border-line dark:bg-[#121a2b]">
        <div className="mb-3.5 flex items-center gap-2">
          <span className="grid size-8 place-items-center rounded-[10px] bg-lavender text-brand">
            <MailPlus size={15} aria-hidden />
          </span>
          <div>
            <h2 className="text-[15px] font-650 text-ink">Invite to a project</h2>
            <p className="text-[12.5px] text-muted">Choose the project first, then the teammate.</p>
          </div>
        </div>

        <form onSubmit={handleInvite}>
          <div className="grid grid-cols-[1.1fr_1.2fr_140px_auto] items-end gap-2.5 max-900:grid-cols-2 max-820:grid-cols-1">
            <label className={teamField}>
              <span>Project</span>
              <ThemeSelect
                value={projectId}
                options={projectOptions}
                onChange={(value) => {
                  setProjectId(value)
                  if (error) setError('')
                }}
                placeholder="Select a project"
                aria-label="Project"
              />
            </label>
            <label className={teamField}>
              <span>Email</span>
              <input
                className="h-[42px] w-full rounded-[11px] border border-line bg-white px-3 font-[inherit] text-[13.5px] text-ink transition-[border-color,box-shadow] duration-150 focus:border-[rgba(109,75,240,0.45)] focus:shadow-[0_0_0_3px_var(--lavender-glow)] focus:outline-none dark:bg-[#121a2b]"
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
              <ThemeSelect
                value={role}
                options={roleOptions}
                onChange={setRole}
                aria-label="Role"
              />
            </label>
            <button
              type="submit"
              className="inline-flex h-[42px] cursor-pointer items-center justify-center gap-[7px] whitespace-nowrap rounded-[11px] border-0 bg-brand-grad px-4 text-[13.5px] font-650 text-white hover:brightness-[1.03] max-900:col-span-full"
            >
              <MailPlus size={16} aria-hidden="true" />
              Send invite
            </button>
          </div>
        </form>

        <div className="mt-[14px] flex items-center justify-between gap-3 border-t border-[#efeafc] pt-[14px] max-820:flex-col max-820:items-stretch dark:border-line">
          <div>
            <span className="block text-xs font-650 text-ink">Or share project invite link</span>
            <code
              className="mt-[3px] block max-w-[560px] overflow-hidden text-ellipsis whitespace-nowrap font-mono text-xs text-muted max-820:max-w-full"
              title={inviteLink}
            >
              {inviteLink}
            </code>
            {selectedProject ? (
              <p className="mt-1 text-[12px] text-muted">
                Link invites to <strong className="text-ink">{selectedProject.name}</strong> as{' '}
                {ROLE_LABELS[role]}.
              </p>
            ) : null}
          </div>
          <button
            type="button"
            className={cn(
              'inline-flex h-[34px] shrink-0 cursor-pointer items-center gap-1.5 rounded-[9px] border border-line bg-white px-3 text-[12.5px] font-650 text-ink hover:border-[#ddd4ff] hover:bg-lavender hover:text-brand-dark dark:bg-[#121a2b]',
              copied && 'border-[#abefc6] bg-[#ecfdf3] text-[#027a48]',
            )}
            onClick={copyLink}
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      </section>

      {!focusedRow ? (
        <section className="mt-7 overflow-hidden rounded-[18px] border border-line bg-white shadow-[0_1px_2px_rgba(16,24,40,0.03)] dark:bg-[#121a2b]">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line px-5 py-4">
            <div>
              <h2 className="text-[16px] font-650 tracking-[-0.02em] text-ink">
                Project access activity
              </h2>
              <p className="mt-0.5 text-[13px] text-muted">
                Every project, member count, roles, and access status — click a row for full
                details.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 text-[11.5px] text-muted">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-soft px-2.5 py-1">
                <Shield size={12} className="text-brand" aria-hidden />
                Role access
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-soft px-2.5 py-1">
                <Users size={12} className="text-brand" aria-hidden />
                Live counts
              </span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-[13px]">
              <thead>
                <tr className="bg-[#fbfafd] dark:bg-[#0f1624]">
                  <th className={th}>Project</th>
                  <th className={th}>Members</th>
                  <th className={th}>Role access</th>
                  <th className={th}>Project status</th>
                  <th className={th}>Access status</th>
                  <th className={`${th} text-right`}>Action</th>
                </tr>
              </thead>
              <tbody>
                {activityRows.map((row) => {
                  const projectMeta = PROJECT_STATUS_META[row.project.status]
                  const accessMeta = ACCESS_STATUS_META[row.accessStatus]
                  return (
                    <tr
                      key={row.project.id}
                      className="cursor-pointer border-t border-line transition-colors duration-150 hover:bg-[rgba(244,241,255,0.65)] dark:hover:bg-[rgba(109,75,240,0.08)]"
                      onClick={() => openProject(row.project.id)}
                    >
                      <td className={td}>
                        <div className="flex items-center gap-3">
                          <span
                            className={cn(
                              'grid size-10 shrink-0 place-items-center rounded-[12px] bg-gradient-to-br text-brand shadow-[inset_0_0_0_1px_rgba(109,75,240,0.08)]',
                              TONE_BG[row.project.previewTone],
                            )}
                          >
                            <FolderKanban size={16} aria-hidden />
                          </span>
                          <div className="min-w-0">
                            <p className="truncate font-650 text-ink">{row.project.name}</p>
                            <p className="mt-0.5 truncate text-[12px] text-muted">
                              {row.project.description}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className={td}>
                        <div className="flex flex-col gap-0.5">
                          <span className="font-650 tabular-nums text-ink">
                            {row.members.length}
                          </span>
                          {row.invites.length > 0 ? (
                            <span className="text-[11.5px] text-[#b54708]">
                              +{row.invites.length} pending
                            </span>
                          ) : (
                            <span className="text-[11.5px] text-muted">on project</span>
                          )}
                        </div>
                      </td>
                      <td className={td}>
                        {(() => {
                          const roleMeta = DISPLAY_ROLE_META[row.displayRole]
                          const RoleIcon = roleMeta.icon
                          return (
                            <span
                              className={cn(
                                'inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11.5px] font-650',
                                roleMeta.className,
                              )}
                            >
                              <RoleIcon size={12} aria-hidden />
                              {roleMeta.label}
                            </span>
                          )
                        })()}
                      </td>
                      <td className={td}>
                        <span
                          className={cn(
                            'inline-flex h-7 items-center rounded-full border px-2.5 text-[11.5px] font-650',
                            projectMeta.className,
                          )}
                        >
                          {projectMeta.label}
                        </span>
                      </td>
                      <td className={td}>
                        <span
                          className={cn(
                            'inline-flex h-7 items-center rounded-full border px-2.5 text-[11.5px] font-650',
                            accessMeta.className,
                          )}
                        >
                          {accessMeta.label}
                        </span>
                      </td>
                      <td className={`${td} text-right`}>
                        <span className="inline-flex items-center gap-1 text-[12.5px] font-650 text-brand">
                          Open
                          <ChevronRight size={14} aria-hidden />
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </section>
      ) : (
        <section className="mt-7">
          <button
            type="button"
            className="mb-3 inline-flex cursor-pointer items-center gap-1.5 border-0 bg-transparent px-0 text-[13px] font-650 text-muted hover:text-brand"
            onClick={() => setFocusedProjectId(null)}
          >
            <ArrowLeft size={15} aria-hidden />
            Back to all projects
          </button>

          <div className="overflow-hidden rounded-[18px] border border-line bg-white shadow-[0_8px_24px_rgba(16,24,40,0.06)] dark:bg-[#121a2b]">
            <div
              className={cn(
                'border-b border-line bg-gradient-to-br px-5 py-5',
                TONE_BG[focusedRow.project.previewTone],
              )}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex min-w-0 items-start gap-3">
                  <span className="grid size-12 shrink-0 place-items-center rounded-[14px] bg-white/80 text-brand shadow-[0_1px_2px_rgba(16,24,40,0.06)] backdrop-blur-sm dark:bg-[#121a2b]/80">
                    <FolderKanban size={20} aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11.5px] font-bold tracking-[0.04em] text-brand uppercase">
                      Project team
                    </p>
                    <h2 className="mt-1 text-[22px] tracking-[-0.03em] text-ink">
                      {focusedRow.project.name}
                    </h2>
                    <p className="mt-1 max-w-[52ch] text-[13.5px] leading-normal text-body">
                      {focusedRow.project.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <span
                        className={cn(
                          'inline-flex h-7 items-center rounded-full border px-2.5 text-[11.5px] font-650',
                          PROJECT_STATUS_META[focusedRow.project.status].className,
                        )}
                      >
                        {PROJECT_STATUS_META[focusedRow.project.status].label}
                      </span>
                      <span
                        className={cn(
                          'inline-flex h-7 items-center rounded-full border px-2.5 text-[11.5px] font-650',
                          ACCESS_STATUS_META[focusedRow.accessStatus].className,
                        )}
                      >
                        {ACCESS_STATUS_META[focusedRow.accessStatus].label}
                      </span>
                      <span className="inline-flex h-7 items-center rounded-full border border-line bg-white/70 px-2.5 text-[11.5px] font-650 text-ink dark:bg-[#121a2b]/70">
                        Updated {focusedRow.project.updatedAt}
                      </span>
                    </div>
                  </div>
                </div>
                <Link
                  to={`/app/projects/${focusedRow.project.id}`}
                  className="inline-flex h-9 items-center gap-1.5 rounded-[10px] border border-line bg-white px-3.5 text-[12.5px] font-650 text-ink no-underline hover:border-[#ddd4ff] hover:bg-lavender hover:text-brand-dark dark:bg-[#121a2b]"
                >
                  Open project
                  <ChevronRight size={14} aria-hidden />
                </Link>
              </div>

              <div className="mt-5 grid grid-cols-4 gap-2.5 max-820:grid-cols-2">
                {(
                  [
                    { label: 'Members', value: focusedRow.members.length, icon: Users },
                    { label: 'Owners', value: focusedRow.owners, icon: Shield },
                    ...(focusedRow.editors > 0
                      ? [{ label: 'Editors', value: focusedRow.editors, icon: Pencil }]
                      : []),
                    ...(focusedRow.viewers > 0
                      ? [{ label: 'Viewers', value: focusedRow.viewers, icon: Eye }]
                      : []),
                    {
                      label: 'Pending',
                      value: focusedRow.invites.length,
                      icon: MailPlus,
                    },
                  ] as const
                ).map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-[14px] border border-white/60 bg-white/75 px-3.5 py-3 backdrop-blur-sm dark:border-line dark:bg-[#121a2b]/75"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[11.5px] font-semibold text-muted">{stat.label}</p>
                      <stat.icon size={14} className="text-brand" aria-hidden />
                    </div>
                    <p className="mt-1 text-[22px] font-650 tracking-[-0.03em] tabular-nums text-ink">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {focusedRow.invites.length > 0 ? (
              <div className="border-b border-line">
                <div className="flex items-center gap-2 px-5 py-3">
                  <h3 className="text-[14px] font-650 text-ink">Pending invites</h3>
                  <span className="inline-flex h-[22px] min-w-[22px] items-center justify-center rounded-full bg-[#fffaeb] px-[7px] text-[11.5px] font-bold text-[#b54708]">
                    {focusedRow.invites.length}
                  </span>
                </div>
                <ul className="m-0 list-none p-0">
                  {focusedRow.invites.map((invite) => (
                    <li
                      key={invite.id}
                      className={`${teamItem} bg-[linear-gradient(90deg,#fffaf3,#fff)] dark:bg-transparent`}
                    >
                      <span className={teamAvatarWarm}>{getInitials(invite.email)}</span>
                      <div className={teamBody}>
                        <strong>{invite.email}</strong>
                        <p>
                          {ROLE_LABELS[invite.role]} · Invited {formatDate(invite.invitedAt)}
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
              </div>
            ) : null}

            <div>
              <div className="flex items-center gap-2 px-5 py-3">
                <h3 className="text-[14px] font-650 text-ink">Members & roles</h3>
                <span className="inline-flex h-[22px] min-w-[22px] items-center justify-center rounded-full bg-lavender px-[7px] text-[11.5px] font-bold text-brand-dark">
                  {focusedRow.members.length}
                </span>
              </div>
              {focusedRow.members.length === 0 ? (
                <p className="px-5 pb-5 text-[13.5px] text-muted">
                  No members on this project yet. Send an invite above to add someone.
                </p>
              ) : (
                <ul className="m-0 list-none border-t border-line p-0">
                  {[...focusedRow.members]
                    .sort((a, b) => {
                      if (a.role === 'owner' && b.role !== 'owner') return -1
                      if (b.role === 'owner' && a.role !== 'owner') return 1
                      return a.name.localeCompare(b.name)
                    })
                    .map((member) => {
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
                            <span className={teamAvatarNavy}>
                              {getInitials(displayName)}
                            </span>
                          )}
                          <div className={teamBody}>
                            <strong>
                              {displayName}
                              {isYou ? <em>You</em> : null}
                            </strong>
                            <p>
                              {member.email} · Joined {formatDate(member.joinedAt)}
                            </p>
                          </div>

                          {isOwner ? (
                            <span className="inline-flex h-7 items-center rounded-full border border-[#ddd4ff] bg-lavender px-2.5 text-xs font-650 text-brand-dark">
                              Owner
                            </span>
                          ) : (
                            <div className={roleSelectWrap}>
                              <ThemeSelect
                                value={member.role as AssignableRole}
                                options={roleOptions}
                                onChange={(next) => updateMemberRole(member.id, next)}
                                aria-label={`Role for ${displayName}`}
                              />
                            </div>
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
              )}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}

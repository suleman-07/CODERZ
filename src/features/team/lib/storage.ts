import { MOCK_PROJECTS } from '@/features/projects/constants/projects'
import { DEFAULT_TEAM } from '@/features/team/constants/defaults'
import {
  TEAM_CHANGED_EVENT,
  TEAM_STORAGE_KEY,
  type TeamInvite,
  type TeamMember,
  type TeamRole,
  type TeamState,
} from '@/features/team/types'

const FALLBACK_PROJECT_ID = MOCK_PROJECTS[0]?.id ?? 'proj-pulse'

function normalizeRole(role: unknown): TeamRole {
  if (role === 'owner' || role === 'editor' || role === 'viewer') return role
  if (role === 'admin') return 'editor'
  return 'viewer'
}

function normalizeMember(raw: unknown): TeamMember | null {
  if (!raw || typeof raw !== 'object') return null
  const value = raw as Partial<TeamMember> & { role?: unknown }
  if (!value.id || !value.email) return null
  return {
    id: value.id,
    name: value.name ?? value.email,
    email: value.email,
    role: normalizeRole(value.role),
    projectId: value.projectId || FALLBACK_PROJECT_ID,
    avatarDataUrl: value.avatarDataUrl ?? null,
    joinedAt: value.joinedAt ?? new Date().toISOString(),
  }
}

function normalizeInvite(raw: unknown): TeamInvite | null {
  if (!raw || typeof raw !== 'object') return null
  const value = raw as Partial<TeamInvite> & { role?: unknown }
  if (!value.id || !value.email) return null
  const role = normalizeRole(value.role)
  return {
    id: value.id,
    email: value.email,
    role: role === 'owner' ? 'viewer' : role,
    projectId: value.projectId || FALLBACK_PROJECT_ID,
    status: value.status === 'accepted' || value.status === 'expired' ? value.status : 'pending',
    invitedAt: value.invitedAt ?? new Date().toISOString(),
  }
}

function mergeTeam(raw: unknown): TeamState {
  if (!raw || typeof raw !== 'object') return structuredClone(DEFAULT_TEAM)
  const value = raw as Partial<TeamState>
  const rawMembers = Array.isArray(value.members)
    ? value.members.map(normalizeMember).filter((m): m is TeamMember => Boolean(m))
    : DEFAULT_TEAM.members

  // Owner already has full access — drop Editor/Viewer rows for the same person on that project.
  const ownerKeys = new Set(
    rawMembers
      .filter((m) => m.role === 'owner')
      .map((m) => `${m.email.toLowerCase()}::${m.projectId}`),
  )
  const members = rawMembers.filter((m) => {
    if (m.role === 'owner') return true
    return !ownerKeys.has(`${m.email.toLowerCase()}::${m.projectId}`)
  })

  const invites = Array.isArray(value.invites)
    ? value.invites.map(normalizeInvite).filter((i): i is TeamInvite => Boolean(i))
    : DEFAULT_TEAM.invites

  return {
    name: value.name ?? DEFAULT_TEAM.name,
    members: members.length > 0 ? members : DEFAULT_TEAM.members,
    invites,
  }
}

export function loadTeam(): TeamState {
  try {
    const raw = localStorage.getItem(TEAM_STORAGE_KEY)
    if (!raw) return structuredClone(DEFAULT_TEAM)
    return mergeTeam(JSON.parse(raw))
  } catch {
    return structuredClone(DEFAULT_TEAM)
  }
}

export function saveTeam(team: TeamState) {
  localStorage.setItem(TEAM_STORAGE_KEY, JSON.stringify(team))
  window.dispatchEvent(new CustomEvent(TEAM_CHANGED_EVENT, { detail: team }))
}

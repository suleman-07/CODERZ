import { DEFAULT_TEAM } from '@/features/team/constants/defaults'
import {
  TEAM_CHANGED_EVENT,
  TEAM_STORAGE_KEY,
  type TeamState,
} from '@/features/team/types'

function mergeTeam(raw: unknown): TeamState {
  if (!raw || typeof raw !== 'object') return structuredClone(DEFAULT_TEAM)
  const value = raw as Partial<TeamState>
  return {
    name: value.name ?? DEFAULT_TEAM.name,
    members: value.members ?? DEFAULT_TEAM.members,
    invites: value.invites ?? DEFAULT_TEAM.invites,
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

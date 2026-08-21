export type TeamRole = 'owner' | 'editor' | 'viewer'

export type InviteStatus = 'pending' | 'accepted' | 'expired'

export interface TeamMember {
  id: string
  name: string
  email: string
  role: TeamRole
  projectId: string
  avatarDataUrl?: string | null
  joinedAt: string
}

export interface TeamInvite {
  id: string
  email: string
  role: Exclude<TeamRole, 'owner'>
  projectId: string
  status: InviteStatus
  invitedAt: string
}

export interface TeamState {
  name: string
  members: TeamMember[]
  invites: TeamInvite[]
}

export const TEAM_STORAGE_KEY = 'Coderz.team.v5'
export const TEAM_CHANGED_EVENT = 'Coderz:team-changed'

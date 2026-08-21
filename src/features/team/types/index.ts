export type TeamRole = 'owner' | 'admin' | 'editor' | 'viewer'

export type InviteStatus = 'pending' | 'accepted' | 'expired'

export interface TeamMember {
  id: string
  name: string
  email: string
  role: TeamRole
  avatarDataUrl?: string | null
  joinedAt: string
}

export interface TeamInvite {
  id: string
  email: string
  role: Exclude<TeamRole, 'owner'>
  status: InviteStatus
  invitedAt: string
}

export interface TeamState {
  name: string
  members: TeamMember[]
  invites: TeamInvite[]
}

export const TEAM_STORAGE_KEY = 'flokana.team'
export const TEAM_CHANGED_EVENT = 'flokana:team-changed'

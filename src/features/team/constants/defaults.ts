import type { TeamRole, TeamState } from '@/features/team/types'

export const ROLE_LABELS: Record<TeamRole, string> = {
  owner: 'Owner',
  admin: 'Admin',
  editor: 'Editor',
  viewer: 'Viewer',
}

export const ROLE_OPTIONS: Exclude<TeamRole, 'owner'>[] = [
  'admin',
  'editor',
  'viewer',
]

export const DEFAULT_TEAM: TeamState = {
  name: 'Flokana Team',
  members: [
    {
      id: 'mem-owner',
      name: 'Imran Ashiq',
      email: 'you@flokana.dev',
      role: 'owner',
      joinedAt: '2026-01-12T10:00:00.000Z',
    },
    {
      id: 'mem-maya',
      name: 'Maya Chen',
      email: 'maya@flokana.dev',
      role: 'editor',
      joinedAt: '2026-03-02T10:00:00.000Z',
    },
  ],
  invites: [
    {
      id: 'inv-1',
      email: 'alex@studio.co',
      role: 'viewer',
      status: 'pending',
      invitedAt: '2026-07-20T09:00:00.000Z',
    },
  ],
}

export function getInitials(nameOrEmail: string) {
  const base = nameOrEmail.includes('@')
    ? nameOrEmail.split('@')[0]
    : nameOrEmail

  return base
    .split(/[\s._-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}

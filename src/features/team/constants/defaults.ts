import type { TeamRole, TeamState } from '@/features/team/types'

export const ROLE_LABELS: Record<TeamRole, string> = {
  owner: 'Owner',
  editor: 'Editor',
  viewer: 'Viewer',
}

/** Roles assignable when inviting or changing access (not Owner). */
export const ROLE_OPTIONS: Exclude<TeamRole, 'owner'>[] = ['editor', 'viewer']

/**
 * Each project highlights one access role in the table (not the same for all).
 * Owners still exist in data for project ownership; Editor/Viewer are teammates.
 */
export const DEFAULT_TEAM: TeamState = {
  name: 'Coderz Team',
  members: [
    // Pulse — Editor access
    {
      id: 'mem-owner-pulse',
      name: 'Imran Ashiq',
      email: 'you@coderz.dev',
      role: 'owner',
      projectId: 'proj-pulse',
      joinedAt: '2026-01-12T10:00:00.000Z',
    },
    {
      id: 'mem-maya-pulse',
      name: 'Maya Chen',
      email: 'maya@coderz.dev',
      role: 'editor',
      projectId: 'proj-pulse',
      joinedAt: '2026-03-02T10:00:00.000Z',
    },
    // Atelier — Viewer access
    {
      id: 'mem-owner-atelier',
      name: 'Imran Ashiq',
      email: 'you@coderz.dev',
      role: 'owner',
      projectId: 'proj-atelier',
      joinedAt: '2026-01-12T10:00:00.000Z',
    },
    {
      id: 'mem-sam-atelier',
      name: 'Sam Rivera',
      email: 'sam@studio.co',
      role: 'viewer',
      projectId: 'proj-atelier',
      joinedAt: '2026-06-01T10:00:00.000Z',
    },
    // Northstar — Owner only
    {
      id: 'mem-owner-northstar',
      name: 'Imran Ashiq',
      email: 'you@coderz.dev',
      role: 'owner',
      projectId: 'proj-northstar',
      joinedAt: '2026-01-12T10:00:00.000Z',
    },
    // Orbit — Editor access (Maya owns)
    {
      id: 'mem-maya-orbit',
      name: 'Maya Chen',
      email: 'maya@coderz.dev',
      role: 'owner',
      projectId: 'proj-orbit',
      joinedAt: '2026-03-02T10:00:00.000Z',
    },
    {
      id: 'mem-you-orbit',
      name: 'Imran Ashiq',
      email: 'you@coderz.dev',
      role: 'editor',
      projectId: 'proj-orbit',
      joinedAt: '2026-04-10T10:00:00.000Z',
    },
    // Ledger — Owner only
    {
      id: 'mem-owner-ledger',
      name: 'Imran Ashiq',
      email: 'you@coderz.dev',
      role: 'owner',
      projectId: 'proj-ledger',
      joinedAt: '2026-01-12T10:00:00.000Z',
    },
    // Signal — Viewer access
    {
      id: 'mem-owner-signal',
      name: 'Imran Ashiq',
      email: 'you@coderz.dev',
      role: 'owner',
      projectId: 'proj-signal',
      joinedAt: '2026-01-12T10:00:00.000Z',
    },
    {
      id: 'mem-jordan-signal',
      name: 'Jordan Lee',
      email: 'jordan@coderz.dev',
      role: 'viewer',
      projectId: 'proj-signal',
      joinedAt: '2026-05-18T10:00:00.000Z',
    },
  ],
  invites: [
    {
      id: 'inv-1',
      email: 'alex@studio.co',
      role: 'viewer',
      projectId: 'proj-atelier',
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

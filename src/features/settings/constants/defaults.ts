import type { AppSettings } from '@/features/settings/types'

export const DEFAULT_SETTINGS: AppSettings = {
  profile: {
    name: 'Imran Ashiq',
    email: 'you@flokana.dev',
    username: 'imran',
    bio: 'Building products with Flokana.',
    avatarDataUrl: null,
  },
  preferences: {
    defaultMode: 'agent',
    language: 'en',
    autoPreview: true,
    openLatestProject: false,
  },
  notifications: {
    buildComplete: true,
    productUpdates: true,
    weeklyDigest: false,
    marketing: false,
  },
  appearance: {
    theme: 'light',
    density: 'comfortable',
  },
  billing: {
    plan: 'free',
    creditsLeft: 42,
    activeProjects: 3,
    cardLast4: null,
    cardBrand: null,
  },
  security: {
    twoFactorEnabled: false,
    passwordUpdatedAt: '2026-04-18T10:00:00.000Z',
    sessions: [
      {
        id: 'sess-current',
        device: 'MacBook Pro · Chrome',
        location: 'Karachi, PK',
        current: true,
        lastActive: 'Now',
      },
      {
        id: 'sess-iphone',
        device: 'iPhone 15 · Safari',
        location: 'Karachi, PK',
        current: false,
        lastActive: '2 days ago',
      },
      {
        id: 'sess-ipad',
        device: 'iPad Air · Safari',
        location: 'Lahore, PK',
        current: false,
        lastActive: '1 week ago',
      },
    ],
  },
  invoices: [],
}

export function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}

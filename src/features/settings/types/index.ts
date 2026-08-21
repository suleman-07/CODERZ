export interface ProfileSettings {
  name: string
  email: string
  username: string
  bio: string
  avatarDataUrl: string | null
}

export interface PreferenceSettings {
  defaultMode: 'agent' | 'chat' | 'plan'
  language: string
  autoPreview: boolean
  openLatestProject: boolean
}

export interface NotificationSettings {
  buildComplete: boolean
  productUpdates: boolean
  weeklyDigest: boolean
  marketing: boolean
}

export interface AppearanceSettings {
  theme: 'light' | 'system' | 'dark'
  density: 'comfortable' | 'compact'
}

export interface BillingSettings {
  plan: 'free' | 'pro'
  creditsLeft: number
  activeProjects: number
  cardLast4: string | null
  cardBrand: string | null
}

export interface SecuritySettings {
  twoFactorEnabled: boolean
  passwordUpdatedAt: string
  sessions: SessionInfo[]
}

export interface SessionInfo {
  id: string
  device: string
  location: string
  current: boolean
  lastActive: string
}

export interface InvoiceInfo {
  id: string
  date: string
  amount: string
  status: 'paid' | 'open'
}

export interface AppSettings {
  profile: ProfileSettings
  preferences: PreferenceSettings
  notifications: NotificationSettings
  appearance: AppearanceSettings
  billing: BillingSettings
  security: SecuritySettings
  invoices: InvoiceInfo[]
}

export const SETTINGS_STORAGE_KEY = 'flokana.settings'
export const SETTINGS_CHANGED_EVENT = 'flokana:settings-changed'

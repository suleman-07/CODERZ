import type { LucideIcon } from 'lucide-react'
import {
  Bell,
  CreditCard,
  Palette,
  Shield,
  SlidersHorizontal,
  UserRound,
} from 'lucide-react'

export type SettingsSectionId =
  | 'profile'
  | 'preferences'
  | 'notifications'
  | 'appearance'
  | 'billing'
  | 'security'

export interface SettingsSection {
  id: SettingsSectionId
  label: string
  description: string
  icon: LucideIcon
}

export const SETTINGS_SECTIONS: SettingsSection[] = [
  {
    id: 'profile',
    label: 'Profile',
    description: 'Your name, email, and public details.',
    icon: UserRound,
  },
  {
    id: 'preferences',
    label: 'Preferences',
    description: 'Defaults for builds and workspace behavior.',
    icon: SlidersHorizontal,
  },
  {
    id: 'notifications',
    label: 'Notifications',
    description: 'Choose what Flokana emails and alerts you about.',
    icon: Bell,
  },
  {
    id: 'appearance',
    label: 'Appearance',
    description: 'Theme and density for the app shell.',
    icon: Palette,
  },
  {
    id: 'billing',
    label: 'Billing',
    description: 'Plan, credits, and invoices.',
    icon: CreditCard,
  },
  {
    id: 'security',
    label: 'Security',
    description: 'Password, sessions, and account protection.',
    icon: Shield,
  },
]

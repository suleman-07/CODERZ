import { DEFAULT_SETTINGS } from '@/features/settings/constants/defaults'
import {
  SETTINGS_CHANGED_EVENT,
  SETTINGS_STORAGE_KEY,
  type AppSettings,
  type AppearanceSettings,
} from '@/features/settings/types'

function mergeSettings(raw: unknown): AppSettings {
  if (!raw || typeof raw !== 'object') return structuredClone(DEFAULT_SETTINGS)

  const value = raw as Partial<AppSettings>
  return {
    ...structuredClone(DEFAULT_SETTINGS),
    ...value,
    profile: { ...DEFAULT_SETTINGS.profile, ...value.profile },
    preferences: { ...DEFAULT_SETTINGS.preferences, ...value.preferences },
    notifications: { ...DEFAULT_SETTINGS.notifications, ...value.notifications },
    appearance: {
      density:
        value.appearance?.density === 'compact' ||
        value.appearance?.density === 'comfortable'
          ? value.appearance.density
          : DEFAULT_SETTINGS.appearance.density,
    },
    billing: { ...DEFAULT_SETTINGS.billing, ...value.billing },
    security: {
      ...DEFAULT_SETTINGS.security,
      ...value.security,
      sessions: value.security?.sessions ?? DEFAULT_SETTINGS.security.sessions,
    },
    invoices: value.invoices ?? DEFAULT_SETTINGS.invoices,
  }
}

export function loadSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY)
    if (!raw) return structuredClone(DEFAULT_SETTINGS)
    return mergeSettings(JSON.parse(raw))
  } catch {
    return structuredClone(DEFAULT_SETTINGS)
  }
}

export function saveSettings(settings: AppSettings) {
  localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings))
  applyAppearance(settings.appearance)
  window.dispatchEvent(new CustomEvent(SETTINGS_CHANGED_EVENT, { detail: settings }))
}

export function applyAppearance(appearance: AppearanceSettings) {
  const root = document.documentElement
  delete root.dataset.theme
  root.dataset.density = appearance.density
}

export function readAvatarFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('Please choose a PNG or JPG image.'))
      return
    }
    if (file.size > 2 * 1024 * 1024) {
      reject(new Error('Image must be under 2MB.'))
      return
    }

    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(new Error('Could not read that image.'))
    reader.readAsDataURL(file)
  })
}

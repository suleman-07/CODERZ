import { useCallback, useEffect, useState } from 'react'
import {
  applyAppearance,
  loadSettings,
  saveSettings,
} from '@/features/settings/lib/storage'
import {
  SETTINGS_CHANGED_EVENT,
  type AppSettings,
} from '@/features/settings/types'

export function useSettings() {
  const [settings, setSettings] = useState<AppSettings>(() => loadSettings())

  useEffect(() => {
    applyAppearance(settings.appearance)
  }, [settings.appearance])

  useEffect(() => {
    const onChange = (event: Event) => {
      const detail = (event as CustomEvent<AppSettings>).detail
      if (detail) setSettings(detail)
      else setSettings(loadSettings())
    }

    const onStorage = (event: StorageEvent) => {
      if (event.key === 'flokana.settings') setSettings(loadSettings())
    }

    window.addEventListener(SETTINGS_CHANGED_EVENT, onChange)
    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener(SETTINGS_CHANGED_EVENT, onChange)
      window.removeEventListener('storage', onStorage)
    }
  }, [])

  const persist = useCallback((next: AppSettings) => {
    setSettings(next)
    saveSettings(next)
  }, [])

  return { settings, setSettings, persist }
}

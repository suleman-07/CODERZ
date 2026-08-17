import {
  DEFAULT_CONNECTED_IDS,
} from '@/features/connectors/constants/connectors'
import {
  CONNECTORS_CHANGED_EVENT,
  CONNECTORS_STORAGE_KEY,
} from '@/features/connectors/types'

export function loadConnectedIds(): string[] {
  try {
    const raw = localStorage.getItem(CONNECTORS_STORAGE_KEY)
    if (!raw) return [...DEFAULT_CONNECTED_IDS]
    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) return [...DEFAULT_CONNECTED_IDS]
    return parsed.filter((id): id is string => typeof id === 'string')
  } catch {
    return [...DEFAULT_CONNECTED_IDS]
  }
}

export function saveConnectedIds(ids: string[]) {
  localStorage.setItem(CONNECTORS_STORAGE_KEY, JSON.stringify(ids))
  window.dispatchEvent(
    new CustomEvent(CONNECTORS_CHANGED_EVENT, { detail: ids }),
  )
}

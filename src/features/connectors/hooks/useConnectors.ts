import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  loadConnectedIds,
  saveConnectedIds,
} from '@/features/connectors/lib/storage'
import { CONNECTORS_CHANGED_EVENT } from '@/features/connectors/types'

export function useConnectors() {
  const [connectedIds, setConnectedIds] = useState<string[]>(() =>
    loadConnectedIds(),
  )

  useEffect(() => {
    const onChange = (event: Event) => {
      const detail = (event as CustomEvent<string[]>).detail
      if (detail) setConnectedIds(detail)
      else setConnectedIds(loadConnectedIds())
    }

    const onStorage = (event: StorageEvent) => {
      if (event.key === 'flokana.connectors') setConnectedIds(loadConnectedIds())
    }

    window.addEventListener(CONNECTORS_CHANGED_EVENT, onChange)
    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener(CONNECTORS_CHANGED_EVENT, onChange)
      window.removeEventListener('storage', onStorage)
    }
  }, [])

  const connectedSet = useMemo(() => new Set(connectedIds), [connectedIds])

  const isConnected = useCallback(
    (id: string) => connectedSet.has(id),
    [connectedSet],
  )

  const toggleConnector = useCallback(
    (id: string) => {
      const next = connectedSet.has(id)
        ? connectedIds.filter((item) => item !== id)
        : [...connectedIds, id]
      setConnectedIds(next)
      saveConnectedIds(next)
    },
    [connectedIds, connectedSet],
  )

  return {
    connectedIds,
    connectedCount: connectedIds.length,
    isConnected,
    toggleConnector,
  }
}

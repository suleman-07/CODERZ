import { useCallback, useEffect, useState } from 'react'
import { loadTeam, saveTeam } from '@/features/team/lib/storage'
import {
  TEAM_CHANGED_EVENT,
  TEAM_STORAGE_KEY,
  type TeamState,
} from '@/features/team/types'

export function useTeam() {
  const [team, setTeam] = useState<TeamState>(() => loadTeam())

  useEffect(() => {
    const onChange = (event: Event) => {
      const detail = (event as CustomEvent<TeamState>).detail
      if (detail) setTeam(detail)
      else setTeam(loadTeam())
    }

    const onStorage = (event: StorageEvent) => {
      if (event.key === TEAM_STORAGE_KEY) setTeam(loadTeam())
    }

    window.addEventListener(TEAM_CHANGED_EVENT, onChange)
    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener(TEAM_CHANGED_EVENT, onChange)
      window.removeEventListener('storage', onStorage)
    }
  }, [])

  const persist = useCallback((next: TeamState) => {
    setTeam(next)
    saveTeam(next)
  }, [])

  return { team, persist }
}

import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  FolderKanban,
  Home,
  LayoutTemplate,
  Plug,
  Search,
  Settings,
  Users,
} from 'lucide-react'
import { MOCK_PROJECTS } from '@/features/projects/constants/projects'
import { cn } from '@/shared/lib/cn'

interface CommandPaletteProps {
  open: boolean
  onClose: () => void
}

const QUICK_ACTIONS = [
  { id: 'home', label: 'Go to Home', icon: Home, to: '/app' },
  { id: 'projects', label: 'Browse projects', icon: FolderKanban, to: '/app/projects' },
  { id: 'templates', label: 'Browse templates', icon: LayoutTemplate, to: '/app/templates' },
  { id: 'connectors', label: 'Open connectors', icon: Plug, to: '/app/connectors' },
  { id: 'team', label: 'Invite teammates', icon: Users, to: '/app/team' },
  { id: 'settings', label: 'Account settings', icon: Settings, to: '/app/settings' },
] as const

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')

  useEffect(() => {
    if (!open) {
      setQuery('')
      return
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    const projects = MOCK_PROJECTS.filter(
      (project) =>
        !q ||
        project.name.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q),
    ).map((project) => ({
      id: project.id,
      label: project.name,
      hint: project.description,
      icon: FolderKanban,
      to: `/app/projects/${project.id}`,
    }))

    const actions = QUICK_ACTIONS.filter(
      (action) => !q || action.label.toLowerCase().includes(q),
    ).map((action) => ({
      id: action.id,
      label: action.label,
      hint: 'Quick action',
      icon: action.icon,
      to: action.to,
    }))

    return [...actions, ...projects]
  }, [query])

  if (!open) return null

  return (
    <div className="cmdk" role="dialog" aria-modal="true" aria-label="Search">
      <button type="button" className="cmdk__backdrop" onClick={onClose} aria-label="Close search" />
      <div className="cmdk__panel">
        <div className="cmdk__input-row">
          <Search size={18} aria-hidden="true" />
          <input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search projects, templates, settings…"
          />
          <kbd>esc</kbd>
        </div>
        <ul className="cmdk__list">
          {results.length === 0 ? (
            <li className="cmdk__empty">No matches</li>
          ) : (
            results.map((item) => {
              const Icon = item.icon
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    className={cn('cmdk__item')}
                    onClick={() => {
                      navigate(item.to)
                      onClose()
                    }}
                  >
                    <Icon size={16} aria-hidden="true" />
                    <span>
                      <strong>{item.label}</strong>
                      <small>{item.hint}</small>
                    </span>
                  </button>
                </li>
              )
            })
          )}
        </ul>
      </div>
    </div>
  )
}

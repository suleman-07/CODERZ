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
    <div
      className="fixed inset-0 z-[80] grid place-items-start justify-center pt-[12vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Search"
    >
      <button
        type="button"
        className="absolute inset-0 border-0 bg-[rgba(16,24,40,0.35)] backdrop-blur-[2px]"
        onClick={onClose}
        aria-label="Close search"
      />
      <div className="relative w-[min(640px,calc(100vw-32px))] overflow-hidden rounded-[18px] border border-line bg-white shadow-[0_24px_60px_rgba(16,24,40,0.18)]">
        <div className="flex items-center gap-2.5 border-b border-line px-4 py-[14px] text-muted">
          <Search size={18} aria-hidden="true" />
          <input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search projects, templates, settings…"
            className="flex-1 border-0 text-[15px] text-ink outline-none"
          />
          <kbd className="rounded-md border border-line px-1.5 py-0.5 text-11 text-faint">esc</kbd>
        </div>
        <ul className="max-h-[360px] list-none overflow-auto p-2">
          {results.length === 0 ? (
            <li className="px-3 py-6 text-center text-[12px] text-muted">No matches</li>
          ) : (
            results.map((item) => {
              const Icon = item.icon
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    className="flex w-full items-center gap-3 rounded-xl border-0 bg-transparent p-3 text-left text-ink hover:bg-lavender"
                    onClick={() => {
                      navigate(item.to)
                      onClose()
                    }}
                  >
                    <Icon size={16} aria-hidden="true" />
                    <span className="grid gap-0.5">
                      <strong className="text-13.5 font-semibold">{item.label}</strong>
                      <small className="text-[12px] text-muted">{item.hint}</small>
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

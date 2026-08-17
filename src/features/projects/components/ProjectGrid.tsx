import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { LayoutGrid, List } from 'lucide-react'
import { MOCK_PROJECTS } from '@/features/projects/constants/projects'
import { ProjectCard } from '@/features/projects/components/ProjectCard'
import { ProjectTable } from '@/features/projects/components/ProjectTable'
import type { ProjectFilter, ProjectView } from '@/features/projects/types'
import { cn } from '@/shared/lib/cn'

const FILTERS: { id: ProjectFilter; label: string }[] = [
  { id: 'all', label: 'All projects' },
  { id: 'starred', label: 'Starred' },
  { id: 'mine', label: 'Created by me' },
  { id: 'shared', label: 'Shared with me' },
]

const VIEWS: { id: ProjectView; label: string; icon: typeof LayoutGrid }[] = [
  { id: 'grid', label: 'Grid', icon: LayoutGrid },
  { id: 'list', label: 'List', icon: List },
]

interface ProjectGridProps {
  heading?: string
  description?: string
  emptyDescription?: string
  showHeading?: boolean
}

function parseView(value: string | null): ProjectView {
  return value === 'list' ? 'list' : 'grid'
}

export function ProjectGrid({
  heading = 'Your projects',
  description = 'Open a project to continue building, or start from the prompt above.',
  emptyDescription = 'Try another filter, or describe a new app in the prompt above.',
  showHeading = true,
}: ProjectGridProps) {
  const [params, setParams] = useSearchParams()
  const filter = (params.get('filter') as ProjectFilter | null) ?? 'all'
  const view = parseView(params.get('view'))
  const [starredIds, setStarredIds] = useState(
    () => new Set(MOCK_PROJECTS.filter((p) => p.starred).map((p) => p.id)),
  )
  const [query, setQuery] = useState('')

  const projects = useMemo(() => {
    return MOCK_PROJECTS.filter((project) => {
      const matchesFilter =
        filter === 'all' ||
        (filter === 'starred' && starredIds.has(project.id)) ||
        (filter === 'mine' && project.owner === 'You') ||
        (filter === 'shared' && project.shared)

      const q = query.trim().toLowerCase()
      const matchesQuery =
        !q ||
        project.name.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q)

      return matchesFilter && matchesQuery
    })
  }, [filter, query, starredIds])

  function setFilter(next: ProjectFilter) {
    const nextParams = new URLSearchParams(params)
    if (next === 'all') nextParams.delete('filter')
    else nextParams.set('filter', next)
    setParams(nextParams, { replace: true })
  }

  function setView(next: ProjectView) {
    const nextParams = new URLSearchParams(params)
    if (next === 'grid') nextParams.delete('view')
    else nextParams.set('view', next)
    setParams(nextParams, { replace: true })
  }

  function toggleStar(id: string) {
    setStarredIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  return (
    <section className={cn('dash-projects', !showHeading && 'dash-projects--compact')}>
      <div className="dash-projects__head">
        {showHeading ? (
          <div>
            <h2>{heading}</h2>
            <p>{description}</p>
          </div>
        ) : null}
        <div className="dash-projects__controls">
          <label className="dash-projects__search">
            <span className="sr-only">Filter projects</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Filter by name…"
            />
          </label>
          <div
            className="dash-projects__view"
            role="group"
            aria-label="Project layout"
          >
            {VIEWS.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  type="button"
                  className={cn(
                    'dash-projects__view-btn',
                    view === item.id && 'is-active',
                  )}
                  aria-pressed={view === item.id}
                  aria-label={`${item.label} view`}
                  title={`${item.label} view`}
                  onClick={() => setView(item.id)}
                >
                  <Icon size={16} aria-hidden="true" />
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div className="dash-projects__tabs" role="tablist" aria-label="Project filters">
        {FILTERS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={filter === item.id}
            className={cn('dash-projects__tab', filter === item.id && 'is-active')}
            onClick={() => setFilter(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {projects.length === 0 ? (
        <div className="dash-projects__empty">
          <h3>No projects here yet</h3>
          <p>{emptyDescription}</p>
        </div>
      ) : view === 'list' ? (
        <ProjectTable
          projects={projects}
          starredIds={starredIds}
          onToggleStar={toggleStar}
        />
      ) : (
        <div className="dash-projects__grid">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              starred={starredIds.has(project.id)}
              onToggleStar={toggleStar}
            />
          ))}
        </div>
      )}
    </section>
  )
}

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
    <section className={cn('mt-12', !showHeading && 'mt-[28px]')}>
      <div
        className={cn(
          'mb-[18px] flex items-end justify-between gap-4 max-960:flex-col max-960:items-stretch',
          !showHeading && 'mb-[14px] justify-end',
        )}
      >
        {showHeading ? (
          <div>
            <h2 className="text-[22px] tracking-[-0.02em]">{heading}</h2>
            <p className="mt-1 text-13.5 text-muted">{description}</p>
          </div>
        ) : null}
        <div className="flex shrink-0 items-center gap-2.5 max-960:flex-wrap">
          <label>
            <span className="sr-only">Filter projects</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Filter by name…"
              className="w-[min(100%,240px)] rounded-full border border-line bg-white px-[14px] py-2.5 text-[13px] outline-none focus:border-[rgba(109,75,240,0.4)] focus:shadow-[0_0_0_4px_var(--lavender-glow)] max-960:w-full"
            />
          </label>
          <div
            className="inline-flex items-center gap-0.5 rounded-[10px] border border-line bg-white p-[3px]"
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
                    'inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[7px] border-0 bg-transparent p-0 text-muted transition-[background,color] duration-150 ease-[ease] hover:bg-soft hover:text-ink',
                    view === item.id && 'bg-lavender text-brand',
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

      <div className="mb-[18px] flex flex-wrap gap-2" role="tablist" aria-label="Project filters">
        {FILTERS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={filter === item.id}
            className={cn(
              'rounded-full border border-transparent bg-transparent px-3 py-2 text-[13px] font-semibold text-muted',
              filter === item.id && 'border-line bg-white text-ink',
            )}
            onClick={() => setFilter(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {projects.length === 0 ? (
        <div className="rounded-[18px] border border-dashed border-line bg-[rgba(255,255,255,0.6)] px-5 py-12 text-center">
          <h3 className="text-base">No projects here yet</h3>
          <p className="mt-1.5 text-13.5 text-muted">{emptyDescription}</p>
        </div>
      ) : view === 'list' ? (
        <ProjectTable
          projects={projects}
          starredIds={starredIds}
          onToggleStar={toggleStar}
        />
      ) : (
        <div className="grid grid-cols-3 gap-4 max-1100:grid-cols-2 max-560:grid-cols-1">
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

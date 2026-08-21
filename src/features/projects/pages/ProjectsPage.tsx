import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { ProjectGrid } from '@/features/projects/components/ProjectGrid'
import { MOCK_PROJECTS } from '@/features/projects/constants/projects'

export function ProjectsPage() {
  const published = MOCK_PROJECTS.filter((p) => p.status === 'published').length
  const building = MOCK_PROJECTS.filter((p) => p.status === 'building').length

  return (
    <div className="projects-page">
      <header className="projects-page__header">
        <div>
          <p className="projects-page__eyebrow">Workspace</p>
          <h1>Projects</h1>
          <p className="projects-page__lead">
            Browse, filter, and open every app you&apos;ve built with Flokana.
          </p>
        </div>
        <div className="projects-page__actions">
          <div className="projects-page__meta">
            <span>
              <strong>{MOCK_PROJECTS.length}</strong> total
            </span>
            <span>
              <strong>{published}</strong> live
            </span>
            <span>
              <strong>{building}</strong> building
            </span>
          </div>
          <Link to="/app" className="projects-page__new">
            <Plus size={16} aria-hidden="true" />
            New project
          </Link>
        </div>
      </header>

      <ProjectGrid
        showHeading={false}
        emptyDescription="Try another filter, or start a new project from the dashboard."
      />
    </div>
  )
}

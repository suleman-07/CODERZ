import { Link } from 'react-router-dom'
import { ExternalLink, Star } from 'lucide-react'
import type { Project } from '@/features/projects/types'
import { cn } from '@/shared/lib/cn'

interface ProjectTableProps {
  projects: Project[]
  starredIds: Set<string>
  onToggleStar: (id: string) => void
}

const STATUS_LABEL: Record<Project['status'], string> = {
  draft: 'Draft',
  building: 'Building',
  published: 'Published',
}

export function ProjectTable({
  projects,
  starredIds,
  onToggleStar,
}: ProjectTableProps) {
  return (
    <div className="project-table-wrap">
      <table className="project-table">
        <thead>
          <tr>
            <th scope="col" className="project-table__star-col">
              <span className="sr-only">Star</span>
            </th>
            <th scope="col">Name</th>
            <th scope="col">Status</th>
            <th scope="col">Owner</th>
            <th scope="col">Updated</th>
            <th scope="col" className="project-table__action-col">
              <span className="sr-only">Open</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {projects.map((project) => {
            const starred = starredIds.has(project.id)
            return (
              <tr key={project.id}>
                <td className="project-table__star-col">
                  <button
                    type="button"
                    className={cn('project-card__star', starred && 'is-active')}
                    aria-label={starred ? 'Unstar project' : 'Star project'}
                    onClick={() => onToggleStar(project.id)}
                  >
                    <Star size={15} fill={starred ? 'currentColor' : 'none'} />
                  </button>
                </td>
                <td>
                  <div className="project-table__name">
                    <span
                      className={cn(
                        'project-table__swatch',
                        `project-card__canvas--${project.previewTone}`,
                      )}
                      aria-hidden="true"
                    />
                    <div>
                      <Link to={`/app/projects/${project.id}`}>
                        {project.name}
                      </Link>
                      <p>{project.description}</p>
                    </div>
                  </div>
                </td>
                <td>
                  <span
                    className={cn(
                      'project-card__status',
                      `project-card__status--${project.status}`,
                    )}
                  >
                    {STATUS_LABEL[project.status]}
                  </span>
                </td>
                <td>{project.owner}</td>
                <td>{project.updatedAt}</td>
                <td className="project-table__action-col">
                  {project.status === 'published' && project.publishedUrl ? (
                    <a
                      href={project.publishedUrl}
                      className="project-card__live"
                      onClick={(event) => event.stopPropagation()}
                    >
                      <ExternalLink size={12} aria-hidden="true" />
                      Live
                    </a>
                  ) : (
                    <Link
                      to={`/app/projects/${project.id}`}
                      className="project-table__open"
                    >
                      Open
                    </Link>
                  )}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

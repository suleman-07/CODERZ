import { Link } from 'react-router-dom'
import { ExternalLink, MoreHorizontal, Star } from 'lucide-react'
import type { Project } from '@/features/projects/types'
import { cn } from '@/shared/lib/cn'

interface ProjectCardProps {
  project: Project
  starred: boolean
  onToggleStar: (id: string) => void
}

const STATUS_LABEL: Record<Project['status'], string> = {
  draft: 'Draft',
  building: 'Building',
  published: 'Published',
}

export function ProjectCard({ project, starred, onToggleStar }: ProjectCardProps) {
  return (
    <article className="project-card">
      <Link to={`/app/projects/${project.id}`} className="project-card__preview">
        <div
          className={cn(
            'project-card__canvas',
            `project-card__canvas--${project.previewTone}`,
          )}
        >
          <div className="project-card__window">
            <span />
            <span />
            <span />
          </div>
          <div className="project-card__ui">
            <div className="project-card__ui-bar" />
            <div className="project-card__ui-grid">
              <div />
              <div />
              <div />
            </div>
          </div>
        </div>
      </Link>

      <div className="project-card__body">
        <div className="project-card__title-row">
          <Link to={`/app/projects/${project.id}`}>
            <h3>{project.name}</h3>
          </Link>
          <button
            type="button"
            className={cn('project-card__star', starred && 'is-active')}
            aria-label={starred ? 'Unstar project' : 'Star project'}
            onClick={() => onToggleStar(project.id)}
          >
            <Star size={15} fill={starred ? 'currentColor' : 'none'} />
          </button>
        </div>

        <p>{project.description}</p>

        <div className="project-card__meta">
          <span
            className={cn(
              'project-card__status',
              `project-card__status--${project.status}`,
            )}
          >
            {STATUS_LABEL[project.status]}
          </span>
          <span>{project.updatedAt}</span>
          {project.status === 'published' && project.publishedUrl ? (
            <a
              href={project.publishedUrl}
              className="project-card__live"
              onClick={(event) => event.stopPropagation()}
            >
              <ExternalLink size={12} aria-hidden="true" />
              Live
            </a>
          ) : null}
          <button type="button" className="project-card__more" aria-label="Project menu">
            <MoreHorizontal size={16} />
          </button>
        </div>
      </div>
    </article>
  )
}

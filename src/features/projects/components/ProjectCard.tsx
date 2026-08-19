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

const CANVAS_TONE: Record<Project['previewTone'], string> = {
  lavender: 'bg-[linear-gradient(160deg,#efe9ff,#f8fafc_70%)]',
  mint: 'bg-[linear-gradient(160deg,#dff7ef,#f8fafc_70%)]',
  sunset: 'bg-[linear-gradient(160deg,#ffe4f1,#fff7ed_70%)]',
  ocean: 'bg-[linear-gradient(160deg,#dcebff,#f8fafc_70%)]',
  sand: 'bg-[linear-gradient(160deg,#f4ebe0,#f8fafc_70%)]',
}

export const STATUS_PILL: Record<Project['status'], string> = {
  published: 'bg-[#ecfdf3] text-[#067647]',
  building: 'bg-lavender text-brand-dark',
  draft: 'bg-[#f2f4f7] text-muted',
}

export const starButtonClass = (starred: boolean) =>
  cn(
    'inline-flex border-0 bg-transparent p-0.5 text-faint',
    starred && 'text-[#f5a524]',
    'hover:text-[#f5a524]',
  )

export function ProjectCard({ project, starred, onToggleStar }: ProjectCardProps) {
  return (
    <article className="overflow-hidden rounded-[18px] border border-line bg-white transition-[border-color,transform,box-shadow] duration-200 ease-[ease] hover:-translate-y-0.5 hover:border-[rgba(109,75,240,0.28)] hover:shadow-[0_14px_30px_rgba(16,24,40,0.08)]">
      <Link to={`/app/projects/${project.id}`} className="block">
        <div className={cn('relative h-[148px] px-4 pt-4', CANVAS_TONE[project.previewTone])}>
          <div className="mb-2.5 flex gap-[5px]">
            <span className="h-[7px] w-[7px] rounded-full bg-[rgba(16,24,40,0.12)]" />
            <span className="h-[7px] w-[7px] rounded-full bg-[rgba(16,24,40,0.12)]" />
            <span className="h-[7px] w-[7px] rounded-full bg-[rgba(16,24,40,0.12)]" />
          </div>
          <div className="h-[110px] rounded-t-xl border border-b-0 border-[rgba(16,24,40,0.08)] bg-[rgba(255,255,255,0.78)] p-3">
            <div className="mb-3 h-2 w-[42%] rounded-full bg-[rgba(16,24,40,0.1)]" />
            <div className="grid h-[58px] grid-cols-[1.1fr_0.9fr_0.9fr] gap-2">
              <div className="rounded-[10px] bg-[rgba(109,75,240,0.1)]" />
              <div className="rounded-[10px] bg-[rgba(230,75,180,0.12)]" />
              <div className="rounded-[10px] bg-[rgba(16,24,40,0.06)]" />
            </div>
          </div>
        </div>
      </Link>

      <div className="px-4 pb-4 pt-[14px]">
        <div className="flex items-start justify-between gap-2">
          <Link to={`/app/projects/${project.id}`}>
            <h3 className="text-[15px] font-650 tracking-[-0.01em]">{project.name}</h3>
          </Link>
          <button
            type="button"
            className={starButtonClass(starred)}
            aria-label={starred ? 'Unstar project' : 'Star project'}
            onClick={() => onToggleStar(project.id)}
          >
            <Star size={15} fill={starred ? 'currentColor' : 'none'} />
          </button>
        </div>

        <p className="mt-1.5 min-h-9 text-12.5 leading-[1.45] text-muted">{project.description}</p>

        <div className="mt-3 flex items-center gap-2 text-[12px] text-faint">
          <span
            className={cn(
              'rounded-full px-2 py-[3px] text-11 font-650',
              STATUS_PILL[project.status],
            )}
          >
            {STATUS_LABEL[project.status]}
          </span>
          <span>{project.updatedAt}</span>
          {project.status === 'published' && project.publishedUrl ? (
            <a
              href={project.publishedUrl}
              className="inline-flex items-center gap-1 font-semibold text-brand"
              onClick={(event) => event.stopPropagation()}
            >
              <ExternalLink size={12} aria-hidden="true" />
              Live
            </a>
          ) : null}
          <button
            type="button"
            className="ml-auto inline-flex border-0 bg-transparent text-faint"
            aria-label="Project menu"
          >
            <MoreHorizontal size={16} />
          </button>
        </div>
      </div>
    </article>
  )
}

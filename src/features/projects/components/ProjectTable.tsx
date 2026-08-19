import { Link } from 'react-router-dom'
import { ExternalLink, Star } from 'lucide-react'
import type { Project } from '@/features/projects/types'
import { STATUS_PILL, starButtonClass } from '@/features/projects/components/ProjectCard'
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

const SWATCH_TONE: Record<Project['previewTone'], string> = {
  lavender: 'bg-[linear-gradient(160deg,#efe9ff,#f8fafc_70%)]',
  mint: 'bg-[linear-gradient(160deg,#dff7ef,#f8fafc_70%)]',
  sunset: 'bg-[linear-gradient(160deg,#ffe4f1,#fff7ed_70%)]',
  ocean: 'bg-[linear-gradient(160deg,#dcebff,#f8fafc_70%)]',
  sand: 'bg-[linear-gradient(160deg,#f4ebe0,#f8fafc_70%)]',
}

export function ProjectTable({
  projects,
  starredIds,
  onToggleStar,
}: ProjectTableProps) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-line bg-white">
      <table className="w-full border-collapse text-13.5">
        <thead>
          <tr>
            <th
              scope="col"
              className="w-11 whitespace-nowrap bg-[rgba(248,247,252,0.9)] px-4 py-[14px] pr-0 text-left align-middle text-[11.5px] font-bold uppercase tracking-[0.03em] text-muted"
            >
              <span className="sr-only">Star</span>
            </th>
            <th className="whitespace-nowrap bg-[rgba(248,247,252,0.9)] px-4 py-[14px] text-left align-middle text-[11.5px] font-bold uppercase tracking-[0.03em] text-muted">
              Name
            </th>
            <th className="whitespace-nowrap bg-[rgba(248,247,252,0.9)] px-4 py-[14px] text-left align-middle text-[11.5px] font-bold uppercase tracking-[0.03em] text-muted">
              Status
            </th>
            <th className="whitespace-nowrap bg-[rgba(248,247,252,0.9)] px-4 py-[14px] text-left align-middle text-[11.5px] font-bold uppercase tracking-[0.03em] text-muted">
              Owner
            </th>
            <th className="whitespace-nowrap bg-[rgba(248,247,252,0.9)] px-4 py-[14px] text-left align-middle text-[11.5px] font-bold uppercase tracking-[0.03em] text-muted">
              Updated
            </th>
            <th
              scope="col"
              className="w-[1%] whitespace-nowrap bg-[rgba(248,247,252,0.9)] px-4 py-[14px] text-right align-middle text-[11.5px] font-bold uppercase tracking-[0.03em] text-muted"
            >
              <span className="sr-only">Open</span>
            </th>
          </tr>
        </thead>
        <tbody className="[&_tr:last-child_td]:border-b-0 [&_tr:hover_td]:bg-[rgba(248,247,252,0.65)]">
          {projects.map((project) => {
            const starred = starredIds.has(project.id)
            return (
              <tr key={project.id}>
                <td className="w-11 border-b border-line px-4 py-[14px] pr-0 text-left align-middle">
                  <button
                    type="button"
                    className={starButtonClass(starred)}
                    aria-label={starred ? 'Unstar project' : 'Star project'}
                    onClick={() => onToggleStar(project.id)}
                  >
                    <Star size={15} fill={starred ? 'currentColor' : 'none'} />
                  </button>
                </td>
                <td className="border-b border-line px-4 py-[14px] text-left align-middle">
                  <div className="flex min-w-[220px] items-start gap-3">
                    <span
                      className={cn(
                        'mt-px h-9 w-9 shrink-0 rounded-[10px]',
                        SWATCH_TONE[project.previewTone],
                      )}
                      aria-hidden="true"
                    />
                    <div>
                      <Link
                        to={`/app/projects/${project.id}`}
                        className="font-650 text-ink no-underline hover:underline"
                      >
                        {project.name}
                      </Link>
                      <p className="mt-0.5 max-w-[42ch] text-12.5 leading-[1.4] text-muted">
                        {project.description}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="border-b border-line px-4 py-[14px] text-left align-middle">
                  <span
                    className={cn(
                      'rounded-full px-2 py-[3px] text-11 font-650',
                      STATUS_PILL[project.status],
                    )}
                  >
                    {STATUS_LABEL[project.status]}
                  </span>
                </td>
                <td className="border-b border-line px-4 py-[14px] text-left align-middle">
                  {project.owner}
                </td>
                <td className="border-b border-line px-4 py-[14px] text-left align-middle">
                  {project.updatedAt}
                </td>
                <td className="w-[1%] whitespace-nowrap border-b border-line px-4 py-[14px] text-right align-middle">
                  {project.status === 'published' && project.publishedUrl ? (
                    <a
                      href={project.publishedUrl}
                      className="inline-flex items-center gap-1 font-semibold text-brand"
                      onClick={(event) => event.stopPropagation()}
                    >
                      <ExternalLink size={12} aria-hidden="true" />
                      Live
                    </a>
                  ) : (
                    <Link
                      to={`/app/projects/${project.id}`}
                      className="text-[13px] font-650 text-brand no-underline hover:underline"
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

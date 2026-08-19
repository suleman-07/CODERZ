import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { ProjectGrid } from '@/features/projects/components/ProjectGrid'
import { MOCK_PROJECTS } from '@/features/projects/constants/projects'

export function ProjectsPage() {
  const published = MOCK_PROJECTS.filter((p) => p.status === 'published').length
  const building = MOCK_PROJECTS.filter((p) => p.status === 'building').length

  return (
    <div className="mx-auto max-w-container px-8 pb-[72px] pt-9 max-960:px-5 max-960:pb-14 max-960:pt-7">
      <header className="mb-2 flex items-end justify-between gap-5 max-960:flex-col max-960:items-start">
        <div>
          <p className="mb-2 text-[12px] font-bold uppercase tracking-[0.04em] text-brand">
            Workspace
          </p>
          <h1 className="text-[clamp(28px,3.5vw,36px)] tracking-[-0.03em] text-ink">
            Projects
          </h1>
          <p className="mt-2 max-w-[46ch] text-[15px] leading-[1.5] text-body">
            Browse, filter, and open every app you&apos;ve built with Flokana.
          </p>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-[14px] max-960:w-full max-960:items-start">
          <div className="flex gap-[14px] text-[13px] text-muted">
            <span>
              <strong className="font-bold text-ink">{MOCK_PROJECTS.length}</strong> total
            </span>
            <span>
              <strong className="font-bold text-ink">{published}</strong> live
            </span>
            <span>
              <strong className="font-bold text-ink">{building}</strong> building
            </span>
          </div>
          <Link
            to="/app"
            className="inline-flex h-[38px] items-center gap-[6px] rounded-[10px] bg-ink px-[14px] text-[13.5px] font-650 text-white no-underline transition-opacity duration-150 hover:opacity-[0.88]"
          >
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

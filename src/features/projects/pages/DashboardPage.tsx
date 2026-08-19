import { DashboardPrompt } from '@/features/projects/components/DashboardPrompt'
import { ProjectGrid } from '@/features/projects/components/ProjectGrid'

export function DashboardPage() {
  return (
    <div className="mx-auto max-w-container px-8 pb-16 pt-10 max-960:px-5 max-960:pb-12 max-960:pt-7">
      <DashboardPrompt />
      <ProjectGrid />
    </div>
  )
}

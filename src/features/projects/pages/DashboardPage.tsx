import { DashboardPrompt } from '@/features/projects/components/DashboardPrompt'
import { ProjectGrid } from '@/features/projects/components/ProjectGrid'

export function DashboardPage() {
  return (
    <div className="dash-home">
      <DashboardPrompt />
      <ProjectGrid />
    </div>
  )
}

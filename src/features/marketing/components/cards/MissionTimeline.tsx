import {
  MISSION_PILLARS,
  type MissionPillar as MissionPillarType,
} from '@/features/marketing/constants/goal'
import { cn } from '@/shared/lib/cn'

const ICON_SIZE = 20

function MissionPillar({
  icon: Icon,
  title,
  description,
  accent,
  index,
}: MissionPillarType & { index: number }) {
  return (
    <li
      className="group grid grid-cols-[56px_1fr] items-center gap-5 py-1 animate-mission-pillar transition-transform duration-200 hover:translate-x-1"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div
        className={cn(
          'grid size-14 place-items-center rounded-full bg-white shadow-[0_4px_20px_rgba(16,24,40,0.05)] transition-[box-shadow_0.2s,transform_0.2s] group-hover:scale-[1.04] group-hover:shadow-[0_6px_24px_rgba(16,24,40,0.08)]',
          accent === 'pink' ? 'text-[#ec4899]' : 'text-[#7c3aed]',
        )}
      >
        <Icon size={ICON_SIZE} strokeWidth={2} aria-hidden />
      </div>
      <div>
        <h3 className="mb-1.5 text-[16px] leading-[1.3] font-semibold tracking-[-0.015em] text-ink">
          {title}
        </h3>
        <p className="m-0 max-w-[320px] text-[14px] leading-[1.55] text-muted">
          {description}
        </p>
      </div>
    </li>
  )
}

export function MissionTimeline() {
  return (
    <div className="relative ml-auto w-full max-w-[440px] max-960:ml-0 max-960:max-w-none">
      <ul className="m-0 flex list-none flex-col gap-10 p-0">
        {MISSION_PILLARS.map((pillar, index) => (
          <MissionPillar key={pillar.id} {...pillar} index={index} />
        ))}
      </ul>
    </div>
  )
}

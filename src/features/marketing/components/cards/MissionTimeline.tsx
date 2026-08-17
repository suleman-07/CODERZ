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
      className={cn('mission-pillar', accent === 'pink' && 'mission-pillar--accent')}
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="mission-pillar__icon">
        <Icon size={ICON_SIZE} strokeWidth={2} aria-hidden />
      </div>
      <div className="mission-pillar__content">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </li>
  )
}

export function MissionTimeline() {
  return (
    <div className="mission-features">
      <ul className="mission-pillars">
        {MISSION_PILLARS.map((pillar, index) => (
          <MissionPillar key={pillar.id} {...pillar} index={index} />
        ))}
      </ul>
    </div>
  )
}

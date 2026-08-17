import type { LucideIcon } from 'lucide-react'
import { BrainCircuit, Globe, Target, Waypoints } from 'lucide-react'

export interface MissionPillar {
  id: string
  icon: LucideIcon
  title: string
  description: string
  accent?: 'pink'
}

export const MISSION_EYEBROW = 'OUR MISSION'

export const MISSION_TITLE_PREFIX = 'Our goal is to build a world where'

export const MISSION_TITLE_GRADIENT = 'technology serves humanity'

export const MISSION_LEAD =
  'Our platform harnesses the power of AI to streamline processes and optimize outcomes.'

export const MISSION_PILLARS: MissionPillar[] = [
  {
    id: 'purpose',
    icon: Target,
    title: 'Purpose-Driven Innovation',
    description: 'Building meaningful technology that improves lives.',
  },
  {
    id: 'platform',
    icon: Globe,
    title: 'AI-Powered Platform',
    description: 'Intelligent automation to simplify complex workflows.',
  },
  {
    id: 'integration',
    icon: Waypoints,
    title: 'Seamless Integration',
    description: 'Connect people, systems, and data effortlessly.',
  },
  {
    id: 'outcomes',
    icon: BrainCircuit,
    title: 'Smarter Outcomes',
    description: 'Optimize performance and drive impact that matters.',
    accent: 'pink',
  },
]

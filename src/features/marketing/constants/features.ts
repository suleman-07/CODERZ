import {
  Bot,
  Box,
  Database,
  Shuffle,
  Puzzle,
  Rocket,
  Shield,
  LineChart,
} from 'lucide-react'
import type { Feature } from '@/features/marketing/types'

export const FEATURES: Feature[] = [
  {
    icon: Database,
    title: 'Leverage Large Action Model',
    description: 'Streamline automation with our powerful model.',
  },
  {
    icon: Shuffle,
    title: 'Cross-Platform Automations',
    description: 'Automate across all apps, whether native, mobile, or web.',
  },
  {
    icon: Box,
    title: 'No API Needed',
    description: 'Automate legacy systems like SAP without requiring APIs.',
  },
  {
    icon: Puzzle,
    title: 'User-Friendly Orchestration Platform',
    description: 'Built for users with no engineering background.',
  },
  {
    icon: Bot,
    title: 'AI & ML Integration',
    description:
      'Open-source AI and ML integration with no need for specialized engineers.',
  },
  {
    icon: Rocket,
    title: 'One-Click Server Deployment',
    description: 'Deploy and manage automation servers with a single click.',
  },
  {
    icon: Shield,
    title: 'Compliance Ready',
    description:
      'SOC I, SOC II, GDPR, HIPAA compliant, with third-party audits.',
  },
  {
    icon: LineChart,
    title: 'Scalable',
    description: 'Built to grow with your needs.',
  },
]

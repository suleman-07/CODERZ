export type PlatformStepId = 'prompt' | 'build' | 'launch'

export interface PlatformStep {
  id: PlatformStepId
  number: string
  title: string
  description: string
}

export const PLATFORM_BADGE = 'For teams & operators'

export const PLATFORM_TITLE_PREFIX = 'Build production-ready web apps,'

export const PLATFORM_TITLE_GRADIENT = 'not just interfaces'

export const PLATFORM_LEAD =
  'Flokana helps you go from idea to production-ready automation. Orchestrate apps, data, and AI-powered logic — all in one platform.'

export const PLATFORM_STEPS: PlatformStep[] = [
  {
    id: 'prompt',
    number: '1',
    title: 'Prompt',
    description:
      'Describe your web app idea in plain English. Tell Flokana what you want to build—features, design, functionality.',
  },
  {
    id: 'build',
    number: '2',
    title: 'Build',
    description:
      'Flokana generates the code, sets up the database, configures authentication, and designs your interface—automatically.',
  },
  {
    id: 'launch',
    number: '3',
    title: 'Launch & Grow',
    description:
      'Deploy instantly, track analytics, collect leads, and iterate continuously. Your website grows with your business.',
  },
]

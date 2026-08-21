import {
  Database,
  Rocket,
  Sparkles,
  Workflow,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

import type { HighlightVisual } from '@/features/marketing/constants/compareVsChatgpt'
import { SIGNUP_HREF } from '@/features/marketing/constants/navigation'

export const COMPARE_MANUS_NAME = 'Manus'

export const VS_MANUS_META = {
  title: 'Coderz vs Manus — Full-Stack AI App Builder Comparison',
  description:
    'Compare Coderz and Manus for shipping software: full-stack generation, provisioned database, deployment, live preview, APIs, and auth — built for product teams that need to ship.',
}

export const VS_MANUS_HERO = {
  eyebrow: 'CODERZ VS MANUS',
  title: 'From autonomous agent to a shipped application',
  subtitle:
    'Manus is strong at open-ended agent workflows across the web. Coderz turns a product idea into a full-stack app — with database, APIs, auth, preview, and deployment in one workspace.',
  ctaLabel: 'Get started',
  ctaHref: SIGNUP_HREF,
  competitorId: 'manus' as const,
}

export const VS_MANUS_VALUE = {
  title: 'A general agent explores. A builder ships.',
  items: [
    {
      icon: Workflow,
      title: 'Full-stack, not open-ended tasks',
      description:
        'UI, APIs, and auth are generated as one product so layers stay connected from the first prompt.',
    },
    {
      icon: Database,
      title: 'Database you can actually use',
      description:
        'We provision and wire the database for your app — schemas, relations, and data access included.',
    },
    {
      icon: Rocket,
      title: 'Deployment in the workflow',
      description:
        'Go from working preview to a live URL without stitching agent outputs into a hosting setup yourself.',
    },
    {
      icon: Sparkles,
      title: 'Iterate on the running app',
      description:
        'Refine features in context with live preview — instead of chasing multi-step agent runs outside your product.',
    },
  ] satisfies { icon: LucideIcon; title: string; description: string }[],
}

export const VS_MANUS_HIGHLIGHTS = [
  {
    id: 'fullstack',
    title: 'One prompt. A coherent full-stack app.',
    description:
      'Coderz scaffolds screens, server logic, and data models together. Manus can drive broad agent tasks — you still need a dedicated product workspace to ship a connected application.',
    ctaLabel: 'Try the builder',
    ctaHref: SIGNUP_HREF,
    visual: 'fullstack' as HighlightVisual,
  },
  {
    id: 'database',
    title: 'Provisioned database — not another tool chain',
    description:
      'Tables, relationships, and CRUD land connected to your UI. Manus can help research or script setups; it does not provision and wire your app database by default.',
    ctaLabel: 'Try the builder',
    ctaHref: SIGNUP_HREF,
    visual: 'database' as HighlightVisual,
  },
  {
    id: 'deploy',
    title: 'Deploy without leaving the builder',
    description:
      'Publish when the preview looks right. Manus can outline or assist with steps — Coderz closes the loop to a live application URL in-product.',
    ctaLabel: 'Try the builder',
    ctaHref: SIGNUP_HREF,
    visual: 'deploy' as HighlightVisual,
  },
  {
    id: 'frontend',
    title: 'UI wired to real APIs and data',
    description:
      'Dashboards and forms talk to the backend and database already in the workspace, so preview reflects a working product — not artifacts from separate agent runs.',
    ctaLabel: 'Try the builder',
    ctaHref: SIGNUP_HREF,
    visual: 'frontend' as HighlightVisual,
  },
  {
    id: 'backend',
    title: 'APIs and auth that stay in sync',
    description:
      'Routes, validation, and sign-in flows are generated with the UI. Changes stay aligned across the stack as you iterate in one place.',
    ctaLabel: 'Try the builder',
    ctaHref: SIGNUP_HREF,
    visual: 'backend' as HighlightVisual,
  },
  {
    id: 'preview',
    title: 'Preview first. Ship when it feels right.',
    description:
      'Validate UX and flows against your generated stack before go-live. Coderz keeps preview and deploy inside the same builder Manus-style agents typically leave fragmented.',
    ctaLabel: 'Try the builder',
    ctaHref: SIGNUP_HREF,
    visual: 'preview' as HighlightVisual,
  },
]

export const VS_MANUS_TABLE = {
  title: 'Coderz and Manus, feature by feature',
  rows: [
    {
      feature: 'Full-stack app generation',
      ours: 'Complete apps from a single prompt',
      theirs: 'Broad agent tasks; app assembly often manual',
    },
    {
      feature: 'Database',
      ours: 'Provisioned DB + schemas wired to the app',
      theirs: 'You connect or host data yourself',
    },
    {
      feature: 'Deployment',
      ours: 'Deploy to a live URL from the builder',
      theirs: 'Steps assisted; hosting still on you',
    },
    {
      feature: 'Frontend generation',
      ours: 'Screens connected to your APIs & data',
      theirs: 'Can produce UI pieces via agent runs',
    },
    {
      feature: 'Backend & API generation',
      ours: 'Server routes inside the product workspace',
      theirs: 'Scripts and snippets you integrate',
    },
    {
      feature: 'Authentication',
      ours: 'Sign-up / login flows in the generated app',
      theirs: 'Typically configured outside the agent',
    },
    {
      feature: 'Application architecture',
      ours: 'Opinionated structure across UI, API, DB',
      theirs: 'Flexible; structure left to your team',
    },
    {
      feature: 'Live preview',
      ours: 'In-product preview of the running app',
      theirs: 'No first-party full-product preview loop',
    },
    {
      feature: 'Testing & debugging',
      ours: 'Iterate on the living application + data',
      theirs: 'Strong at multi-step investigation tasks',
    },
    {
      feature: 'Iterative development',
      ours: 'Chat edits the whole product in place',
      theirs: 'New agent runs across tools and tabs',
    },
    {
      feature: 'Best for',
      ours: 'Shipping production-ready software products',
      theirs: 'Open-ended research and agent workflows',
    },
  ],
}

export const VS_MANUS_WHEN = {
  title: 'When each tool is the better fit',
  chatgpt: {
    title: 'Reach for Manus when you need…',
    points: [
      'Open-ended research across the web',
      'Multi-step agent tasks outside a single app',
      'Exploring options before committing to a stack',
      'Automating busywork across many tools',
      'A general-purpose agent, not a product builder',
    ],
  },
  coderz: {
    title: 'Reach for Coderz when you need…',
    points: [
      'A full-stack application, not scattered agent outputs',
      'A real database provisioned and wired to the app',
      'Deployment to a live URL from the builder',
      'Frontend, APIs, and auth that stay in sync',
      'Live preview while you iterate toward ship',
    ],
  },
}

export const VS_MANUS_CTA = {
  title: 'Build the app Manus can only assist with.',
  ctaLabel: 'Get started',
  ctaHref: SIGNUP_HREF,
  subtitle: '*no credit card required',
}

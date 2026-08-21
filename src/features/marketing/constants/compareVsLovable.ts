import {
  Database,
  Rocket,
  Sparkles,
  Workflow,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

import type { HighlightVisual } from '@/features/marketing/constants/compareVsChatgpt'
import { SIGNUP_HREF } from '@/features/marketing/constants/navigation'

export const COMPARE_LOVABLE_NAME = 'Lovable'

export const VS_LOVABLE_META = {
  title: 'Coderz vs Lovable — Full-Stack AI App Builder Comparison',
  description:
    'Compare Coderz and Lovable for shipping software: full-stack generation, provisioned database, deployment, live preview, APIs, and auth — beyond UI-first prototypes.',
}

export const VS_LOVABLE_HERO = {
  eyebrow: 'CODERZ VS LOVABLE',
  title: 'From polished UI to a shipped application',
  subtitle:
    'Lovable helps you generate beautiful interfaces fast. Coderz turns a product idea into a full-stack app — with database, APIs, auth, preview, and deployment in one workspace.',
  ctaLabel: 'Get started',
  ctaHref: SIGNUP_HREF,
  competitorId: 'lovable' as const,
}

export const VS_LOVABLE_VALUE = {
  title: 'A UI builder prototypes. A builder ships.',
  items: [
    {
      icon: Workflow,
      title: 'Full-stack, not frontend-only',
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
        'Go from working preview to a live URL without stitching hosting and backend glue yourself.',
    },
    {
      icon: Sparkles,
      title: 'Iterate on the running app',
      description:
        'Refine features in context with live preview — instead of hardening a UI mock into a real product later.',
    },
  ] satisfies { icon: LucideIcon; title: string; description: string }[],
}

export const VS_LOVABLE_HIGHLIGHTS = [
  {
    id: 'fullstack',
    title: 'One prompt. A coherent full-stack app.',
    description:
      'Coderz scaffolds screens, server logic, and data models together. Lovable can get you to a stunning interface quickly — you still own much of the backend and production path.',
    ctaLabel: 'Try the builder',
    ctaHref: SIGNUP_HREF,
    visual: 'fullstack' as HighlightVisual,
  },
  {
    id: 'database',
    title: 'Provisioned database — not mock data',
    description:
      'Tables, relationships, and CRUD land connected to your UI. Prototypes with placeholder state are fine for demos; shipping software needs a real data layer.',
    ctaLabel: 'Try the builder',
    ctaHref: SIGNUP_HREF,
    visual: 'database' as HighlightVisual,
  },
  {
    id: 'deploy',
    title: 'Deploy without leaving the builder',
    description:
      'Publish when the preview looks right. Lovable helps you move fast on UI — Coderz closes the loop to a live application URL.',
    ctaLabel: 'Try the builder',
    ctaHref: SIGNUP_HREF,
    visual: 'deploy' as HighlightVisual,
  },
  {
    id: 'frontend',
    title: 'UI wired to real APIs and data',
    description:
      'Dashboards and forms talk to the backend and database already in the workspace, so preview reflects a working product — not mock markup.',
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
      'Validate UX and flows against your generated stack before go-live — so what you ship matches what you clicked through.',
    ctaLabel: 'Try the builder',
    ctaHref: SIGNUP_HREF,
    visual: 'preview' as HighlightVisual,
  },
]

export const VS_LOVABLE_TABLE = {
  title: 'Coderz and Lovable, feature by feature',
  rows: [
    {
      feature: 'Full-stack app generation',
      ours: 'Complete apps from a single prompt',
      theirs: 'Strong UI generation; backend often manual',
    },
    {
      feature: 'Database',
      ours: 'Provisioned DB + schemas wired to the app',
      theirs: 'Typically mock data or bring-your-own DB',
    },
    {
      feature: 'Deployment',
      ours: 'Deploy to a live URL from the builder',
      theirs: 'Publish paths vary; more glue for full apps',
    },
    {
      feature: 'Frontend generation',
      ours: 'Screens connected to your APIs & data',
      theirs: 'Excellent polished interfaces & layouts',
    },
    {
      feature: 'Backend & API generation',
      ours: 'Server routes inside the product workspace',
      theirs: 'Limited / external setup common',
    },
    {
      feature: 'Authentication',
      ours: 'Sign-up / login flows in the generated app',
      theirs: 'Often added separately or via templates',
    },
    {
      feature: 'Application architecture',
      ours: 'Opinionated structure across UI, API, DB',
      theirs: 'Frontend-centric structure by default',
    },
    {
      feature: 'Live preview',
      ours: 'In-product preview of the running app',
      theirs: 'Strong UI preview of generated screens',
    },
    {
      feature: 'Testing & debugging',
      ours: 'Iterate on the living application + data',
      theirs: 'Iterate visually on the interface',
    },
    {
      feature: 'Iterative development',
      ours: 'Chat edits the whole product in place',
      theirs: 'Fast visual iteration on screens',
    },
    {
      feature: 'Best for',
      ours: 'Shipping production-ready software products',
      theirs: 'Rapid UI prototypes & marketing surfaces',
    },
  ],
}

export const VS_LOVABLE_WHEN = {
  title: 'When each tool is the better fit',
  chatgpt: {
    title: 'Reach for Lovable when you need…',
    points: [
      'A polished UI or landing page quickly',
      'Visual exploration before committing to stack',
      'Frontend-heavy prototypes for stakeholders',
      'Marketing sites with strong design output',
      'A starting point you will harden elsewhere',
    ],
  },
  coderz: {
    title: 'Reach for Coderz when you need…',
    points: [
      'A full-stack application, not just screens',
      'A real database provisioned and wired to the app',
      'Deployment to a live URL from the builder',
      'Frontend, APIs, and auth that stay in sync',
      'Live preview while you iterate toward ship',
    ],
  },
}

export const VS_LOVABLE_CTA = {
  title: 'Build the app Lovable can only preview.',
  ctaLabel: 'Get started',
  ctaHref: SIGNUP_HREF,
  subtitle: '*no credit card required',
}

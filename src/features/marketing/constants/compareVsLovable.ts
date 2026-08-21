import { Database, Layers, Rocket, ShieldCheck } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

import type { HighlightVisual } from '@/features/marketing/constants/compareVsChatgpt'
import { SIGNUP_HREF } from '@/features/marketing/constants/navigation'

export const COMPARE_LOVABLE_NAME = 'Lovable'

export const VS_LOVABLE_META = {
  title: 'Coderz vs Lovable — AI Full-Stack App Builder Comparison',
  description:
    'Compare Coderz and Lovable for shipping software: full-stack generation, provisioned database, APIs, auth, live preview, and deployment — beyond UI-first prototypes.',
}

export const VS_LOVABLE_HERO = {
  eyebrow: 'CODERZ VS LOVABLE',
  title: 'Choosing the best platform for modern web apps',
  subtitle:
    'Lovable excels at generating polished frontends fast. Coderz turns a product idea into a coherent full-stack app — with database, APIs, auth, preview, and deploy in one workspace.',
  ctaLabel: 'Get started for free',
  ctaHref: SIGNUP_HREF,
  competitorLabel: 'Lv',
}

export const VS_LOVABLE_SIDES = {
  title: 'Full-stack builder vs. UI-first builder',
  left: {
    title: 'Coderz — full-stack agent',
    description:
      'Purpose-built to generate connected frontend, backend, database, and auth as one product you can preview and deploy.',
    points: [
      'UI, APIs, and data models stay in sync',
      'Provisioned database wired to the app',
      'Deploy to a live URL from the builder',
      'Iterate on the running application',
    ],
  },
  right: {
    title: 'Lovable — UI-first builder',
    description:
      'Strong at rapid interface generation and visual polish. Backend, data, and production wiring often remain your responsibility.',
    points: [
      'Excellent for marketing sites & UI mocks',
      'Fast visual iteration on screens',
      'You often assemble backend & hosting',
      'Great starting point for frontend-heavy work',
    ],
  },
}

export const VS_LOVABLE_VALUE = {
  title: 'Why Coderz is different',
  items: [
    {
      icon: Layers,
      title: 'Full stack from day one',
      description:
        'Screens, server routes, and schemas are generated together — not a frontend you still have to wire by hand.',
    },
    {
      icon: Database,
      title: 'Real database, not placeholders',
      description:
        'We provision and connect the database so CRUD and relations work in preview, not just in a mock layer.',
    },
    {
      icon: ShieldCheck,
      title: 'Auth that ships with the app',
      description:
        'Sign-up and login flows land inside the generated product, aligned with your APIs and data model.',
    },
    {
      icon: Rocket,
      title: 'Deploy without the glue work',
      description:
        'Go from a working preview to a live URL in the same workspace — without stitching hosting yourself.',
    },
  ] satisfies { icon: LucideIcon; title: string; description: string }[],
}

export const VS_LOVABLE_HIGHLIGHTS = [
  {
    id: 'fullstack',
    title: 'One prompt. A coherent full-stack app.',
    description:
      'Coderz scaffolds UI, APIs, and data as one product. Lovable can get you to a stunning interface quickly — you still own much of the backend and production path.',
    ctaLabel: 'Try the builder',
    ctaHref: SIGNUP_HREF,
    visual: 'fullstack' as HighlightVisual,
  },
  {
    id: 'database',
    title: 'Provisioned database — not mock data',
    description:
      'Tables, relationships, and queries land connected to your UI. Prototypes with fake state are fine for demos; shipping software needs a real data layer.',
    ctaLabel: 'Try the builder',
    ctaHref: SIGNUP_HREF,
    visual: 'database' as HighlightVisual,
  },
  {
    id: 'backend',
    title: 'APIs and auth that stay in sync',
    description:
      'Routes, validation, and sign-in are generated with the screens. Changes stay aligned across the stack as you iterate in one place.',
    ctaLabel: 'Try the builder',
    ctaHref: SIGNUP_HREF,
    visual: 'backend' as HighlightVisual,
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
    id: 'preview',
    title: 'Preview the real product, not just the page',
    description:
      'Validate flows against your generated stack and data before go-live — so what you ship matches what you clicked through.',
    ctaLabel: 'Try the builder',
    ctaHref: SIGNUP_HREF,
    visual: 'preview' as HighlightVisual,
  },
  {
    id: 'frontend',
    title: 'UI wired to real APIs and live data',
    description:
      'Dashboards and forms talk to backend and database already in the workspace. Beautiful screens become a working product faster.',
    ctaLabel: 'Try the builder',
    ctaHref: SIGNUP_HREF,
    visual: 'frontend' as HighlightVisual,
  },
]

export const VS_LOVABLE_TABLE = {
  title: 'Feature comparison: Coderz vs Lovable',
  rows: [
    {
      feature: 'Primary focus',
      ours: 'Full-stack apps — UI, API, DB, auth',
      theirs: 'UI-first generation & visual polish',
    },
    {
      feature: 'Full-stack generation',
      ours: 'Connected frontend + backend from one prompt',
      theirs: 'Strong frontend; backend often manual',
    },
    {
      feature: 'Database',
      ours: 'Provisioned DB + schemas wired to the app',
      theirs: 'Typically mock data or bring-your-own DB',
    },
    {
      feature: 'Backend & APIs',
      ours: 'Server routes inside the product workspace',
      theirs: 'Limited / external setup common',
    },
    {
      feature: 'Authentication',
      ours: 'Sign-up / login flows in the generated app',
      theirs: 'Often added separately or via templates',
    },
    {
      feature: 'Live preview',
      ours: 'In-product preview of the running stack',
      theirs: 'Strong UI preview of generated screens',
    },
    {
      feature: 'Real-time data',
      ours: 'Live metrics, synced DB, streaming preview',
      theirs: 'Static mocks unless you wire your own',
    },
    {
      feature: 'Deployment',
      ours: 'Deploy to a live URL from the builder',
      theirs: 'Publish paths vary; more glue for full apps',
    },
    {
      feature: 'Application architecture',
      ours: 'Opinionated structure across UI, API, DB',
      theirs: 'Frontend-centric structure by default',
    },
    {
      feature: 'Best for',
      ours: 'Shipping production-ready software products',
      theirs: 'Rapid UI prototypes & marketing surfaces',
    },
  ],
}

export const VS_LOVABLE_WHEN = {
  title: 'When to use each tool',
  theirs: {
    title: 'Reach for Lovable when you need…',
    points: [
      'A polished UI or landing page quickly',
      'Visual exploration before committing to stack',
      'Frontend-heavy prototypes for stakeholders',
      'Marketing sites with strong design output',
      'A starting point you will harden elsewhere',
    ],
  },
  ours: {
    title: 'Reach for Coderz when you need…',
    points: [
      'A full-stack application, not just screens',
      'A real database provisioned and wired',
      'APIs and auth that stay in sync with the UI',
      'Deployment to a live URL from the builder',
      'Live preview of the working product end-to-end',
    ],
  },
}

export const VS_LOVABLE_FAQS = [
  {
    question: 'Is Coderz a replacement for Lovable?',
    answer:
      'Not always. Lovable is excellent for UI-first work. Coderz is built for shipping complete applications — frontend, backend, database, auth, preview, and deploy — so teams that need the full stack often prefer Coderz.',
  },
  {
    question: 'Can I still get a beautiful UI with Coderz?',
    answer:
      'Yes. Coderz generates production-oriented interfaces wired to real APIs and data. You iterate in preview until the product looks and behaves right — not just until the mock looks right.',
  },
  {
    question: 'Does Coderz include a database?',
    answer:
      'Yes. Coderz provisions and wires a database for your app, including schemas and data access, so you are not stuck with placeholder state.',
  },
  {
    question: 'How does deployment compare?',
    answer:
      'Coderz is designed so you can publish from the builder when preview looks right. UI-first tools often leave more of the hosting and backend glue to you.',
  },
  {
    question: 'Which should my team start with?',
    answer:
      'If you need a stunning interface prototype today, Lovable can be a great fit. If you need a shippable full-stack product with database and deploy, start with Coderz.',
  },
]

export const VS_LOVABLE_CTA = {
  title: 'Build beyond the UI. Ship the full stack.',
  ctaLabel: 'Get started',
  ctaHref: SIGNUP_HREF,
  subtitle: '*no credit card required',
}

import {
  Database,
  Rocket,
  Sparkles,
  Workflow,
} from 'lucide-react'
import { SIGNUP_HREF } from '@/features/marketing/constants/navigation'
import type { LucideIcon } from 'lucide-react'

export const COMPARE_PLATFORM_NAME = 'Coderz'
export const COMPARE_CHATGPT_NAME = 'ChatGPT'

export const VS_CHATGPT_META = {
  title: 'Coderz vs ChatGPT — Full-Stack AI App Builder Comparison',
  description:
    'Compare Coderz and ChatGPT for shipping software: full-stack generation, provisioned database, deployment, live preview, APIs, and auth — not just code snippets.',
}

export const VS_CHATGPT_HERO = {
  eyebrow: 'CODERZ VS CHATGPT',
  title: 'From chat replies to a shipped application',
  subtitle:
    'ChatGPT helps you write and reason about code. Coderz turns a product idea into a full-stack app — with database, APIs, auth, preview, and deployment in one workspace.',
  ctaLabel: 'Get started',
  ctaHref: SIGNUP_HREF,
  competitorId: 'chatgpt' as const,
}

export const VS_CHATGPT_VALUE = {
  title: 'An assistant answers. A builder ships.',
  items: [
    {
      icon: Workflow,
      title: 'Full-stack, not fragments',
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
        'Go from working preview to a live URL without piecing together hosting guides from a chat.',
    },
    {
      icon: Sparkles,
      title: 'Iterate on the running app',
      description:
        'Refine features in context with live preview — instead of copy-pasting snippets into a local repo.',
    },
  ] satisfies { icon: LucideIcon; title: string; description: string }[],
}

export type HighlightVisual =
  | 'fullstack'
  | 'frontend'
  | 'backend'
  | 'database'
  | 'preview'
  | 'deploy'

export const VS_CHATGPT_HIGHLIGHTS = [
  {
    id: 'fullstack',
    title: 'One prompt. A coherent full-stack app.',
    description:
      'Coderz scaffolds screens, server logic, and data models together. ChatGPT can draft files — you still assemble, wire, and maintain the project yourself.',
    ctaLabel: 'Try the builder',
    ctaHref: SIGNUP_HREF,
    visual: 'fullstack' as HighlightVisual,
  },
  {
    id: 'database',
    title: 'Provisioned database — not schema advice',
    description:
      'Tables, relationships, and CRUD land connected to your UI. ChatGPT is great at explaining SQL; it does not host or attach a database to your product.',
    ctaLabel: 'Try the builder',
    ctaHref: SIGNUP_HREF,
    visual: 'database' as HighlightVisual,
  },
  {
    id: 'deploy',
    title: 'Deploy without leaving the builder',
    description:
      'Publish when the preview looks right. ChatGPT can outline Vercel or AWS steps — it cannot configure and ship your application for you.',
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
      'Validate UX and flows against your generated stack before go-live. ChatGPT has no first-party preview of your full application.',
    ctaLabel: 'Try the builder',
    ctaHref: SIGNUP_HREF,
    visual: 'preview' as HighlightVisual,
  },
]

export const VS_CHATGPT_TABLE = {
  title: 'Coderz and ChatGPT, feature by feature',
  rows: [
    {
      feature: 'Full-stack app generation',
      ours: 'Complete apps from a single prompt',
      theirs: 'Code snippets you assemble yourself',
    },
    {
      feature: 'Database',
      ours: 'Provisioned DB + schemas wired to the app',
      theirs: 'SQL / schema advice only — you host it',
    },
    {
      feature: 'Deployment',
      ours: 'Deploy to a live URL from the builder',
      theirs: 'Guides only — you set up hosting yourself',
    },
    {
      feature: 'Frontend generation',
      ours: 'Screens connected to your APIs & data',
      theirs: 'Isolated UI / component examples',
    },
    {
      feature: 'Backend & API generation',
      ours: 'Server routes inside the product workspace',
      theirs: 'Handler examples for you to integrate',
    },
    {
      feature: 'Authentication',
      ours: 'Sign-up / login flows in the generated app',
      theirs: 'Auth code samples and explanations',
    },
    {
      feature: 'Application architecture',
      ours: 'Opinionated structure across UI, API, DB',
      theirs: 'You choose and enforce the structure',
    },
    {
      feature: 'Live preview',
      ours: 'In-product preview of the running app',
      theirs: 'Not available',
    },
    {
      feature: 'Testing & debugging',
      ours: 'Iterate on the living application + data',
      theirs: 'Strong reasoning on paste-in errors',
    },
    {
      feature: 'Iterative development',
      ours: 'Chat edits the whole product in place',
      theirs: 'Copy-paste revision cycles',
    },
    {
      feature: 'General Q&A / research',
      ours: 'Builder-focused assistance',
      theirs: 'Excellent open-ended assistant',
    },
  ],
}

export const VS_CHATGPT_WHEN = {
  title: 'When each tool is the better fit',
  chatgpt: {
    title: 'Reach for ChatGPT when you need…',
    points: [
      'Brainstorming, explanations, or quick answers',
      'Help learning a language or framework',
      'A single function, patch, or code review',
      'Debugging an error you paste into the chat',
      'Drafting docs, RFCs, or product copy',
    ],
  },
  coderz: {
    title: 'Reach for Coderz when you need…',
    points: [
      'A full-stack application, not scattered snippets',
      'A real database provisioned and wired to the app',
      'Deployment to a live URL from the builder',
      'Frontend, APIs, and auth that stay in sync',
      'Live preview while you iterate toward ship',
    ],
  },
}

export const VS_CHATGPT_CTA = {
  title: 'Build the app ChatGPT can only describe.',
  ctaLabel: 'Get started',
  ctaHref: SIGNUP_HREF,
  subtitle: '*no credit card required',
}

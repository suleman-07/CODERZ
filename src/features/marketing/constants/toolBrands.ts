export type ToolBrandId =
  | 'github'
  | 'stripe'
  | 'notion'
  | 'figma'
  | 'vercel'
  | 'linear'
  | 'framer'
  | 'dropbox'

export interface ToolBrand {
  id: ToolBrandId
  name: string
  href: string
  color: string
}

export const TOOL_BRANDS: ToolBrand[] = [
  { id: 'github', name: 'GitHub', href: 'https://github.com', color: '#181717' },
  { id: 'stripe', name: 'Stripe', href: 'https://stripe.com', color: '#635BFF' },
  { id: 'notion', name: 'Notion', href: 'https://notion.so', color: '#000000' },
  { id: 'figma', name: 'Figma', href: 'https://figma.com', color: '#F24E1E' },
  { id: 'vercel', name: 'Vercel', href: 'https://vercel.com', color: '#000000' },
  { id: 'linear', name: 'Linear', href: 'https://linear.app', color: '#5E6AD2' },
  { id: 'framer', name: 'Framer', href: 'https://framer.com', color: '#0055FF' },
  { id: 'dropbox', name: 'Dropbox', href: 'https://dropbox.com', color: '#0061FF' },
  // { id: 'slack', name: 'Slack', href: 'https://slack.com', color: '#4A154B' },
]

export const LOGO_STRIP_EYEBROW = 'Trusted by product teams at modern enterprises'

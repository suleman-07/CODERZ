export type TemplateCategory =
  | 'all'
  | 'landing'
  | 'saas'
  | 'ecommerce'
  | 'dashboard'
  | 'portfolio'
  | 'internal'

export type TemplateTone =
  | 'lavender'
  | 'mint'
  | 'sunset'
  | 'ocean'
  | 'sand'

export interface Template {
  id: string
  name: string
  description: string
  category: Exclude<TemplateCategory, 'all'>
  prompt: string
  previewTone: TemplateTone
  tags: string[]
  popular?: boolean
  new?: boolean
}

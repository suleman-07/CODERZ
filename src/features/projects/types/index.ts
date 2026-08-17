export type ProjectStatus = 'draft' | 'published' | 'building'

export type ProjectFilter = 'all' | 'starred' | 'mine' | 'shared'

export type ProjectView = 'grid' | 'list'

export interface Project {
  id: string
  name: string
  description: string
  status: ProjectStatus
  starred: boolean
  shared: boolean
  owner: string
  updatedAt: string
  previewTone: 'lavender' | 'mint' | 'sunset' | 'ocean' | 'sand'
  publishedUrl?: string
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  timestamp: string
}

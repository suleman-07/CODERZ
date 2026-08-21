export type ConnectorCategory =
  | 'all'
  | 'payments'
  | 'auth'
  | 'data'
  | 'comms'
  | 'ai'
  | 'devtools'

export type ConnectorFilter = ConnectorCategory | 'connected'

export interface Connector {
  id: string
  name: string
  description: string
  category: Exclude<ConnectorCategory, 'all'>
  accent: string
  mark: string
  popular?: boolean
}

export const CONNECTORS_STORAGE_KEY = 'Coderz.connectors'
export const CONNECTORS_CHANGED_EVENT = 'Coderz:connectors-changed'

export const AUTH_STORAGE_KEY = 'flokana.auth'
export const AUTH_CHANGED_EVENT = 'flokana:auth-changed'

export interface AuthUser {
  id: string
  email: string
  firstName: string
  lastName: string
}

export interface AuthSession {
  user: AuthUser
  createdAt: string
}

export interface AuthAccount {
  email: string
  password: string
  firstName: string
  lastName: string
}

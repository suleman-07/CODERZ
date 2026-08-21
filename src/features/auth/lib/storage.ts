import {
  AUTH_CHANGED_EVENT,
  AUTH_STORAGE_KEY,
  type AuthAccount,
  type AuthSession,
  type AuthUser,
} from '@/features/auth/types'

const ACCOUNTS_KEY = 'flokana.auth.accounts'
const RESET_KEY = 'flokana.auth.reset'

function readJson<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return null
    return JSON.parse(raw) as T
  } catch {
    return null
  }
}

function writeJson(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value))
}

function notify() {
  window.dispatchEvent(new CustomEvent(AUTH_CHANGED_EVENT))
}

function loadAccounts(): AuthAccount[] {
  return readJson<AuthAccount[]>(ACCOUNTS_KEY) ?? []
}

function saveAccounts(accounts: AuthAccount[]) {
  writeJson(ACCOUNTS_KEY, accounts)
}

function toUser(account: AuthAccount): AuthUser {
  return {
    id: `user_${account.email.toLowerCase()}`,
    email: account.email,
    firstName: account.firstName,
    lastName: account.lastName,
  }
}

export function loadSession(): AuthSession | null {
  return readJson<AuthSession>(AUTH_STORAGE_KEY)
}

export function saveSession(session: AuthSession | null) {
  if (!session) localStorage.removeItem(AUTH_STORAGE_KEY)
  else writeJson(AUTH_STORAGE_KEY, session)
  notify()
}

export function findAccount(email: string) {
  const normalized = email.trim().toLowerCase()
  return loadAccounts().find((account) => account.email.toLowerCase() === normalized) ?? null
}

export async function mockDelay(ms = 450) {
  await new Promise((resolve) => setTimeout(resolve, ms))
}

export async function signIn(email: string, password: string): Promise<AuthSession> {
  await mockDelay()
  const account = findAccount(email)
  if (!account || account.password !== password) {
    throw new Error('Invalid email or password.')
  }
  const session: AuthSession = {
    user: toUser(account),
    createdAt: new Date().toISOString(),
  }
  saveSession(session)
  return session
}

export async function signUp(input: {
  email: string
  password: string
  firstName: string
  lastName: string
}): Promise<AuthSession> {
  await mockDelay()
  const email = input.email.trim()
  if (findAccount(email)) {
    throw new Error('An account with this email already exists.')
  }
  if (input.password.length < 8) {
    throw new Error('Password must be at least 8 characters.')
  }

  const account: AuthAccount = {
    email,
    password: input.password,
    firstName: input.firstName.trim(),
    lastName: input.lastName.trim(),
  }
  saveAccounts([...loadAccounts(), account])

  const session: AuthSession = {
    user: toUser(account),
    createdAt: new Date().toISOString(),
  }
  saveSession(session)
  return session
}

export async function requestPasswordReset(email: string): Promise<string> {
  await mockDelay()
  const account = findAccount(email)
  if (!account) {
    // Avoid leaking whether the email exists.
    return 'If an account exists for that email, a reset link is ready.'
  }
  const token = `reset_${btoa(account.email).replace(/=+$/, '')}`
  writeJson(RESET_KEY, { email: account.email, token, createdAt: Date.now() })
  return 'Reset link ready. Continue to set a new password.'
}

export async function resetPassword(token: string, password: string): Promise<void> {
  await mockDelay()
  if (password.length < 8) {
    throw new Error('Password must be at least 8 characters.')
  }
  const payload = readJson<{ email: string; token: string }>(RESET_KEY)
  if (!payload || payload.token !== token) {
    throw new Error('This reset link is invalid or has expired.')
  }
  const accounts = loadAccounts()
  const index = accounts.findIndex((account) => account.email === payload.email)
  if (index < 0) {
    throw new Error('This reset link is invalid or has expired.')
  }
  accounts[index] = { ...accounts[index], password }
  saveAccounts(accounts)
  localStorage.removeItem(RESET_KEY)
}

export function getLatestResetToken(): string | null {
  return readJson<{ token: string }>(RESET_KEY)?.token ?? null
}

export function signOut() {
  saveSession(null)
}

export async function continueWithDemo(): Promise<AuthSession> {
  await mockDelay(250)
  const existing = findAccount('demo@flokana.com')
  if (!existing) {
    return signUp({
      email: 'demo@flokana.com',
      password: 'password123',
      firstName: 'Demo',
      lastName: 'User',
    })
  }
  return signIn('demo@flokana.com', 'password123')
}

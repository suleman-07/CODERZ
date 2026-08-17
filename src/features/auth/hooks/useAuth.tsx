import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  loadSession,
  continueWithDemo,
  requestPasswordReset,
  resetPassword,
  signIn,
  signOut as clearSession,
  signUp,
} from '@/features/auth/lib/storage'
import {
  AUTH_CHANGED_EVENT,
  type AuthSession,
  type AuthUser,
} from '@/features/auth/types'

interface AuthContextValue {
  user: AuthUser | null
  session: AuthSession | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<AuthSession>
  register: (input: {
    email: string
    password: string
    firstName: string
    lastName: string
  }) => Promise<AuthSession>
  continueDemo: () => Promise<AuthSession>
  forgotPassword: (email: string) => Promise<string>
  resetPassword: (token: string, password: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<AuthSession | null>(() => loadSession())

  useEffect(() => {
    const sync = () => setSession(loadSession())
    window.addEventListener(AUTH_CHANGED_EVENT, sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener(AUTH_CHANGED_EVENT, sync)
      window.removeEventListener('storage', sync)
    }
  }, [])

  const login = useCallback(async (email: string, password: string) => {
    const next = await signIn(email, password)
    setSession(next)
    return next
  }, [])

  const register = useCallback(
    async (input: {
      email: string
      password: string
      firstName: string
      lastName: string
    }) => {
      const next = await signUp(input)
      setSession(next)
      return next
    },
    [],
  )

  const continueDemo = useCallback(async () => {
    const next = await continueWithDemo()
    setSession(next)
    return next
  }, [])

  const forgotPassword = useCallback(async (email: string) => {
    return requestPasswordReset(email)
  }, [])

  const reset = useCallback(async (token: string, password: string) => {
    await resetPassword(token, password)
  }, [])

  const logout = useCallback(() => {
    clearSession()
    setSession(null)
  }, [])

  const value = useMemo<AuthContextValue>(
    () => ({
      user: session?.user ?? null,
      session,
      isAuthenticated: Boolean(session),
      login,
      register,
      continueDemo,
      forgotPassword,
      resetPassword: reset,
      logout,
    }),
    [session, login, register, continueDemo, forgotPassword, reset, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

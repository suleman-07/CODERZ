import { useEffect, type ReactNode } from 'react'
import { StrictMode } from 'react'
import { AuthProvider } from '@/features/auth'
import { applyAppearance, loadSettings } from '@/features/settings'

interface AppProvidersProps {
  children: ReactNode
}

/**
 * Application-wide provider hierarchy.
 * Routing is owned by AppRouter via createBrowserRouter + RouterProvider.
 */
export function AppProviders({ children }: AppProvidersProps) {
  useEffect(() => {
    applyAppearance(loadSettings().appearance)
  }, [])

  return (
    <StrictMode>
      <AuthProvider>{children}</AuthProvider>
    </StrictMode>
  )
}

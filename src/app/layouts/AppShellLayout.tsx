import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { AppSidebar, CommandPalette } from '@/features/projects'
import { cn } from '@/shared/lib/cn'

export function AppShellLayout() {
  const location = useLocation()
  const isWorkspace = location.pathname.startsWith('/app/projects/')
  const [collapsed, setCollapsed] = useState(isWorkspace)
  const [searchOpen, setSearchOpen] = useState(false)

  useEffect(() => {
    setCollapsed(isWorkspace)
  }, [isWorkspace])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const meta = event.metaKey || event.ctrlKey
      if (meta && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setSearchOpen(true)
      }
      if (meta && event.key.toLowerCase() === 'b') {
        event.preventDefault()
        setCollapsed((value) => !value)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <div className={cn('app-shell', isWorkspace && 'app-shell--workspace')}>
      {!isWorkspace ? (
        <AppSidebar
          collapsed={collapsed}
          onToggle={() => setCollapsed((value) => !value)}
        />
      ) : null}

      <main className="app-shell__main">
        <Outlet />
      </main>

      <CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  )
}

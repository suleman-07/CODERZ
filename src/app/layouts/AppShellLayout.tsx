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
    <div
      className={cn(
        'flex min-h-screen bg-app-shell text-ink max-960:flex-col',
        isWorkspace && 'bg-[#f4f5f8]',
      )}
    >
      {!isWorkspace ? (
        <AppSidebar
          collapsed={collapsed}
          onToggle={() => setCollapsed((value) => !value)}
        />
      ) : null}

      <main className="min-h-screen min-w-0 flex-1 dark:bg-canvas">
        <Outlet />
      </main>

      <CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  )
}

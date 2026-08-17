import { Outlet } from 'react-router-dom'
import { Logo } from '@/shared/components/ui/Logo'

export function AuthLayout() {
  return (
    <div className="auth-page">
      <span className="auth-glow auth-glow--top" aria-hidden />
      <span className="auth-glow auth-glow--left" aria-hidden />
      <span className="auth-glow auth-glow--right" aria-hidden />
      <span className="auth-deco auth-deco--1" aria-hidden />
      <span className="auth-deco auth-deco--2" aria-hidden />
      <span className="auth-deco auth-deco--3" aria-hidden />
      <span className="auth-deco auth-deco--4" aria-hidden />

      <header className="auth-topbar">
        <Logo href="/" />
      </header>

      <main className="auth-main">
        <Outlet />
      </main>
    </div>
  )
}

import { cn } from '@/shared/lib/cn'
import { btn, btnPrimary } from '@/shared/lib/tw'

export function NotFoundPage() {
  return (
    <main className="w-full overflow-x-clip bg-canvas px-6 py-20 text-center">
      <h1 className="mb-3 text-[28px] font-semibold">Page not found</h1>
      <p className="mb-6 text-muted">The page you are looking for does not exist.</p>
      <a href="/" className={cn(btn, btnPrimary)}>
        Back to home
      </a>
    </main>
  )
}

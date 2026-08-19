import { isRouteErrorResponse, useRouteError } from 'react-router-dom'
import { cn } from '@/shared/lib/cn'
import { btn, btnPrimary } from '@/shared/lib/tw'

export function ErrorPage() {
  const error = useRouteError()

  let title = 'Something went wrong'
  let message = 'An unexpected error occurred. Please try again.'

  if (isRouteErrorResponse(error)) {
    title = error.status === 404 ? 'Page not found' : `Error ${error.status}`
    message =
      typeof error.data === 'string'
        ? error.data
        : error.statusText || message
  } else if (error instanceof Error) {
    message = error.message
  }

  return (
    <main className="w-full overflow-x-clip bg-canvas px-6 py-20 text-center">
      <h1 className="mb-3 text-[28px] font-semibold">{title}</h1>
      <p className="mb-6 text-muted">{message}</p>
      <a href="/" className={cn(btn, btnPrimary)}>
        Back to home
      </a>
    </main>
  )
}

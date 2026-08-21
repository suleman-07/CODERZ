import { isRouteErrorResponse, useRouteError } from 'react-router-dom'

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
    <main className="page" style={{ padding: '80px 24px', textAlign: 'center' }}>
      <h1 style={{ fontSize: '28px', fontWeight: 600, marginBottom: '12px' }}>
        {title}
      </h1>
      <p style={{ color: 'var(--muted)', marginBottom: '24px' }}>{message}</p>
      <a href="/" className="btn btn-primary">
        Back to home
      </a>
    </main>
  )
}

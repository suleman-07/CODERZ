export function NotFoundPage() {
  return (
    <main className="page" style={{ padding: '80px 24px', textAlign: 'center' }}>
      <h1 style={{ fontSize: '28px', fontWeight: 600, marginBottom: '12px' }}>
        Page not found
      </h1>
      <p style={{ color: 'var(--muted)', marginBottom: '24px' }}>
        The page you are looking for does not exist.
      </p>
      <a href="/" className="btn btn-primary">
        Back to home
      </a>
    </main>
  )
}

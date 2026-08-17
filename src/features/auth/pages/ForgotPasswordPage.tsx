import { type FormEvent, useState } from 'react'
import { Link } from 'react-router-dom'
import { AuthCard } from '@/features/auth/components/AuthCard'
import { AuthField } from '@/features/auth/components/AuthField'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { getLatestResetToken } from '@/features/auth/lib/storage'

export function ForgotPasswordPage() {
  const { forgotPassword } = useAuth()
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [token, setToken] = useState<string | null>(null)

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setError('')
    setMessage('')
    setLoading(true)
    try {
      const nextMessage = await forgotPassword(email)
      setMessage(nextMessage)
      setToken(getLatestResetToken())
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not send reset link.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthCard
      title="Forgot password"
      subtitle="Enter your work email and we’ll help you reset access."
      footer={
        <p>
          Remembered it? <Link to="/login">Back to sign in</Link>
        </p>
      }
    >
      <form className="auth-form" onSubmit={submit}>
        <AuthField
          label="Work email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        {error ? <p className="auth-alert">{error}</p> : null}
        {message ? <p className="auth-success">{message}</p> : null}

        <button type="submit" className="auth-submit" disabled={loading}>
          {loading ? 'Sending…' : 'Send reset link'}
        </button>
      </form>

      {token ? (
        <p className="auth-demo-note">
          Demo mode:{' '}
          <Link to={`/reset-password?token=${encodeURIComponent(token)}`}>
            Open reset password
          </Link>
        </p>
      ) : null}
    </AuthCard>
  )
}

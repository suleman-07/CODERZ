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
      <form className="flex flex-col gap-4" onSubmit={submit}>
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

        {error ? (
          <p className="m-0 rounded-[10px] border border-[#fecdca] bg-[#fef3f2] px-3 py-2.5 text-[13px] leading-[1.4] text-[#b42318]">
            {error}
          </p>
        ) : null}
        {message ? (
          <p className="m-0 rounded-[10px] border border-[#abefc6] bg-[#ecfdf3] px-3 py-2.5 text-[13px] leading-[1.4] text-[#027a48]">
            {message}
          </p>
        ) : null}

        <button
          type="submit"
          className="mt-1 w-full cursor-pointer rounded-full border-0 bg-brand-grad py-3 font-[inherit] text-sm font-semibold text-white transition duration-200 hover:enabled:brightness-95 disabled:cursor-not-allowed disabled:opacity-70"
          disabled={loading}
        >
          {loading ? 'Sending…' : 'Send reset link'}
        </button>
      </form>

      {token ? (
        <p className="mt-4 rounded-[10px] border border-[rgba(109,75,240,0.14)] bg-lavender px-3 py-2.5 text-[13px] leading-[1.4] text-body [&_a]:font-semibold [&_a]:text-brand">
          Demo mode:{' '}
          <Link to={`/reset-password?token=${encodeURIComponent(token)}`}>
            Open reset password
          </Link>
        </p>
      ) : null}
    </AuthCard>
  )
}

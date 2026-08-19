import { type FormEvent, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { AuthCard } from '@/features/auth/components/AuthCard'
import { AuthField } from '@/features/auth/components/AuthField'
import { useAuth } from '@/features/auth/hooks/useAuth'

export function ResetPasswordPage() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const { resetPassword } = useAuth()
  const token = params.get('token') ?? ''
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setError('')

    if (!token) {
      setError('Missing reset token. Request a new link.')
      return
    }
    if (password !== confirm) {
      setError('Passwords do not match.')
      return
    }

    setLoading(true)
    try {
      await resetPassword(token, password)
      navigate('/login', { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not reset password.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthCard
      title="Set a new password"
      subtitle="Choose a strong password to secure your Flokana account."
      footer={
        <p>
          <Link to="/login">Back to sign in</Link>
        </p>
      }
    >
      <form className="flex flex-col gap-4" onSubmit={submit}>
        <AuthField
          label="New password"
          name="password"
          type="password"
          autoComplete="new-password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          hint="Must be at least 8 characters."
          required
          minLength={8}
        />
        <AuthField
          label="Confirm password"
          name="confirm"
          type="password"
          autoComplete="new-password"
          placeholder="••••••••"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          required
          minLength={8}
        />

        {error ? (
          <p className="m-0 rounded-[10px] border border-[#fecdca] bg-[#fef3f2] px-3 py-2.5 text-[13px] leading-[1.4] text-[#b42318]">
            {error}
          </p>
        ) : null}

        <button
          type="submit"
          className="mt-1 w-full cursor-pointer rounded-full border-0 bg-brand-grad py-3 font-[inherit] text-sm font-semibold text-white transition duration-200 hover:enabled:brightness-95 disabled:cursor-not-allowed disabled:opacity-70"
          disabled={loading || !token}
        >
          {loading ? 'Saving…' : 'Update password'}
        </button>
      </form>
    </AuthCard>
  )
}

import { type FormEvent, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { AuthCard } from '@/features/auth/components/AuthCard'
import { AuthField } from '@/features/auth/components/AuthField'
import { AuthSocialButtons } from '@/features/auth/components/AuthSocialButtons'
import { useAuth } from '@/features/auth/hooks/useAuth'

export function LoginPage() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const { login, continueDemo } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const next = params.get('next') || '/app'

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login(email, password)
      navigate(next, { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not sign in.')
    } finally {
      setLoading(false)
    }
  }

  const onSocial = async () => {
    setError('')
    setLoading(true)
    try {
      await continueDemo()
      navigate(next, { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not continue.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthCard
      title="Welcome back"
      subtitle="Sign in to continue to your automations."
      footer={
        <p>
          New to Flokana? <Link to="/signup">Create an account</Link>
        </p>
      }
    >
      <AuthSocialButtons onContinue={onSocial} />

      <div className="my-6 flex items-center gap-[14px]">
        <span className="h-px flex-1 bg-line" />
        <span className="text-xs font-medium text-faint">or</span>
        <span className="h-px flex-1 bg-line" />
      </div>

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
        <AuthField
          label="Password"
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          trailing={
            <Link to="/forgot-password" className="text-[12.5px] font-semibold text-brand hover:text-brand-dark">
              Forgot password?
            </Link>
          }
        />

        {error ? (
          <p className="m-0 rounded-[10px] border border-[#fecdca] bg-[#fef3f2] px-3 py-2.5 text-[13px] leading-[1.4] text-[#b42318]">
            {error}
          </p>
        ) : null}

        <button
          type="submit"
          className="mt-1 w-full cursor-pointer rounded-full border-0 bg-brand-grad py-3 font-[inherit] text-sm font-semibold text-white transition duration-200 hover:enabled:brightness-95 disabled:cursor-not-allowed disabled:opacity-70"
          disabled={loading}
        >
          {loading ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
    </AuthCard>
  )
}

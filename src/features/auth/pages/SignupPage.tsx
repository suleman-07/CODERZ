import { type FormEvent, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthCard } from '@/features/auth/components/AuthCard'
import { AuthField } from '@/features/auth/components/AuthField'
import { AuthSocialButtons } from '@/features/auth/components/AuthSocialButtons'
import { useAuth } from '@/features/auth/hooks/useAuth'

export function SignupPage() {
  const navigate = useNavigate()
  const { register, continueDemo } = useAuth()
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setError('')
    setLoading(true)
    try {
      await register({ email, password, firstName, lastName })
      navigate('/app', { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not create account.')
    } finally {
      setLoading(false)
    }
  }

  const onSocial = async () => {
    setError('')
    setLoading(true)
    try {
      await continueDemo()
      navigate('/app', { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not continue.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthCard
      title="Create your account"
      subtitle="Start building production automations in minutes."
      footer={
        <p>
          Already have an account? <Link to="/login">Sign in</Link>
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
        <div className="grid grid-cols-2 gap-3 max-640:grid-cols-1">
          <AuthField
            label="First name"
            name="firstName"
            autoComplete="given-name"
            placeholder="Alex"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required
          />
          <AuthField
            label="Last name"
            name="lastName"
            autoComplete="family-name"
            placeholder="Rivera"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            required
          />
        </div>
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
          autoComplete="new-password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          hint="Must be at least 8 characters."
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
          disabled={loading}
        >
          {loading ? 'Creating account…' : 'Create account'}
        </button>
      </form>
    </AuthCard>
  )
}

import type { ReactNode } from 'react'

interface AuthCardProps {
  title: string
  subtitle: string
  children: ReactNode
  footer?: ReactNode
}

export function AuthCard({ title, subtitle, children, footer }: AuthCardProps) {
  return (
    <div className="w-full max-w-[420px] rounded-[20px] border border-line bg-white px-9 pb-8 pt-9 shadow-[0_24px_60px_rgba(16,24,40,0.1)] max-640:rounded-[16px] max-640:px-[22px] max-640:pb-6 max-640:pt-7">
      <h1 className="m-0 text-center text-2xl font-semibold tracking-[-0.02em]">
        {title}
      </h1>
      <p className="mt-2 mb-0 text-center text-[13.5px] text-muted">{subtitle}</p>
      {children}
      {footer ? (
        <div className="mt-6 text-center text-[13.5px] text-muted [&_a]:font-semibold [&_a]:text-brand hover:[&_a]:text-brand-dark">
          {footer}
        </div>
      ) : null}
    </div>
  )
}

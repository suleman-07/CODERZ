import { type FormEvent, useState } from 'react'
import {
  FOOTER_COLUMNS,
  FOOTER_COMPLIANCE,
  FOOTER_LEGAL_LINKS,
  FOOTER_NEWSLETTER,
  FOOTER_SOCIALS,
  FOOTER_TAGLINE,
} from '@/features/marketing/constants/footer'
import type { FooterSocialNetwork } from '@/features/marketing/types'
import { Container } from '@/shared/components/ui/Container'
import { Logo } from '@/shared/components/ui/Logo'
import { cn } from '@/shared/lib/cn'
import { btn, btnPrimary } from '@/shared/lib/tw'

function SocialIcon({ network }: { network: FooterSocialNetwork }) {
  switch (network) {
    case 'x':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.717-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z"
          />
        </svg>
      )
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
          />
        </svg>
      )
    case 'github':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
          />
        </svg>
      )
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"
          />
        </svg>
      )
    case 'discord':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028 14.09 14.09 0 001.226-1.994.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.548-13.66a.061.061 0 00-.031-.03zM8.02 15.331c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"
          />
        </svg>
      )
  }
}

export function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  function handleSubscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer className="border-t border-line bg-[linear-gradient(180deg,#fafbfd_0%,#fff_42%),#fff]">
      <Container wide>
        <div className="flex items-center justify-between gap-7 border-b border-line pt-9 pb-2 max-960:flex-col max-960:items-start max-960:pt-8">
          <div className="max-w-[420px]">
            <h3 className="text-[18px] font-[650] tracking-[-0.02em] text-ink">
              {FOOTER_NEWSLETTER.title}
            </h3>
            <p className="mt-2 text-[13.5px] leading-[1.55] text-body">
              {FOOTER_NEWSLETTER.description}
            </p>
          </div>

          {subscribed ? (
            <p className="text-[14px] font-medium text-brand" role="status">
              You&apos;re in — watch your inbox for the next drop.
            </p>
          ) : (
            <form
              className="flex w-[min(100%,420px)] items-center gap-2.5 rounded-full border border-line bg-white p-1.5 shadow-[0_1px_2px_rgba(16,24,40,0.04)] transition-[border-color_0.2s_ease,box-shadow_0.2s_ease] focus-within:border-[rgba(109,75,240,0.45)] focus-within:shadow-[0_0_0_4px_var(--lavender-glow)] max-960:w-full max-560:flex-col max-560:items-stretch max-560:rounded-[16px] max-560:p-2"
              onSubmit={handleSubscribe}
              noValidate
            >
              <label className="sr-only" htmlFor="footer-email">
                Work email
              </label>
              <input
                id="footer-email"
                type="email"
                name="email"
                autoComplete="email"
                placeholder={FOOTER_NEWSLETTER.placeholder}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                className="min-w-0 flex-1 border-0 bg-transparent px-[14px] py-2.5 font-[inherit] text-[14px] text-ink outline-none placeholder:text-faint"
              />
              <button
                type="submit"
                className={cn(
                  btn,
                  btnPrimary,
                  'shrink-0 rounded-full px-[18px] py-2.5 text-[13px] max-560:w-full max-560:justify-center',
                )}
              >
                {FOOTER_NEWSLETTER.cta}
              </button>
            </form>
          )}
        </div>

        <div className="grid grid-cols-[1.55fr_repeat(4,minmax(0,1fr))] gap-y-10 gap-x-7 pt-11 pb-9 max-1100:grid-cols-4 max-1100:gap-y-8 max-1100:gap-x-5 max-960:grid-cols-2 max-960:gap-y-8 max-960:gap-x-6 max-560:grid-cols-1 max-560:gap-7 max-560:pt-9 max-560:pb-7">
          <div className="max-1100:col-span-full">
            <Logo href="#top" />
            <p className="mt-4 max-w-[280px] text-[13.5px] leading-[1.65] text-body max-1100:max-w-[460px] max-960:max-w-[420px]">
              {FOOTER_TAGLINE}
            </p>
            <div className="mt-[22px] flex flex-wrap gap-2.5">
              {FOOTER_SOCIALS.map((social) => (
                <a
                  key={social.network}
                  href={social.href}
                  className="inline-flex size-9 items-center justify-center rounded-[10px] border border-line bg-white text-muted transition-[color_0.2s_ease,border-color_0.2s_ease,background_0.2s_ease,transform_0.2s_ease] hover:-translate-y-px hover:border-[rgba(109,75,240,0.35)] hover:bg-lavender hover:text-brand [&>svg]:size-[15px]"
                  aria-label={social.label}
                  title={social.label}
                >
                  <SocialIcon network={social.network} />
                </a>
              ))}
            </div>
          </div>

          {FOOTER_COLUMNS.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h4 className="mb-[18px] text-[12px] font-[650] tracking-[0.04em] text-ink uppercase">
                {column.title}
              </h4>
              {column.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="mb-3 flex items-center gap-2 text-[13.5px] leading-[1.45] text-body transition-colors duration-150 hover:text-brand"
                  {...(link.external
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                >
                  <span>{link.label}</span>
                  {link.badge ? (
                    <span className="inline-flex items-center rounded-full bg-lavender px-[7px] py-0.5 text-[10px] font-[650] tracking-[0.02em] text-brand uppercase">
                      {link.badge}
                    </span>
                  ) : null}
                  {link.external ? (
                    <span className="text-[11px] text-faint" aria-hidden="true">
                      ↗
                    </span>
                  ) : null}
                </a>
              ))}
            </nav>
          ))}
        </div>

        <div className="grid grid-cols-4 gap-4 border-y border-line py-[22px] max-1100:grid-cols-2 max-960:grid-cols-2 max-560:grid-cols-1 max-560:gap-2.5">
          {FOOTER_COMPLIANCE.map((badge) => (
            <div
              key={badge.label}
              className="flex items-start gap-3 rounded-[12px] border border-transparent bg-white/70 px-[14px] py-3 transition-[border-color_0.2s_ease,background_0.2s_ease] hover:border-line hover:bg-white"
            >
              <span
                className="mt-[5px] size-2 shrink-0 rounded-full bg-brand-grad shadow-[0_0_0_4px_var(--lavender-glow)]"
                aria-hidden="true"
              />
              <div>
                <strong className="block text-[13px] font-[650] tracking-[-0.01em] text-ink">
                  {badge.label}
                </strong>
                <span className="mt-[3px] block text-[12px] leading-[1.45] text-muted">
                  {badge.description}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between gap-x-6 gap-y-4 py-[22px] pb-7 text-[12.5px] text-muted max-560:flex-col max-560:gap-[14px] max-560:text-center">
          <span>© {new Date().getFullYear()} Flokana Ltd. All rights reserved.</span>

          <nav
            className="flex flex-wrap items-center justify-center gap-y-2 gap-x-[18px] max-560:justify-center"
            aria-label="Legal"
          >
            {FOOTER_LEGAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-medium text-ink transition-colors duration-150 hover:text-brand"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            className="font-medium text-ink transition-colors duration-150 hover:text-brand"
            href="#top"
          >
            Back to top ↑
          </a>
        </div>
      </Container>
    </footer>
  )
}

import type { ReactNode } from 'react'
import { Footer } from '@/features/marketing/components/Footer'
import { Navbar } from '@/features/marketing/components/Navbar'
import { Button } from '@/shared/components/ui/Button'

interface ComparePageShellProps {
  children: ReactNode
  ctaTitle: string
  ctaLabel: string
  ctaHref: string
  ctaSubtitle?: string
}

export function ComparePageShell({
  children,
  ctaTitle,
  ctaLabel,
  ctaHref,
  ctaSubtitle = '*no credit card required',
}: ComparePageShellProps) {
  return (
    <>
      <div className="relative bg-[#fafbfd]">
        <Navbar />
        {children}
      </div>

      <section className="border-t border-line bg-white px-8 py-16 text-center max-960:px-6 max-960:py-14 max-560:px-4 max-560:py-12">
        <h2 className="mx-auto max-w-[560px] text-[clamp(24px,3vw,32px)] font-semibold leading-[1.25] tracking-[-0.025em] text-ink">
          {ctaTitle}
        </h2>
        <div className="mt-7 flex justify-center">
          <Button variant="primary" href={ctaHref}>
            {ctaLabel}
          </Button>
        </div>
        <p className="mt-3 text-[12px] text-muted">{ctaSubtitle}</p>
      </section>

      <Footer />
    </>
  )
}

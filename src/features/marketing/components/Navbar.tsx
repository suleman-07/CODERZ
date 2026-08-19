import { useEffect, useState } from 'react'
import { FEATURES_MEGA_MENU } from '@/features/marketing/constants/featuresMegaMenu'
import { SOLUTIONS_MEGA_MENU } from '@/features/marketing/constants/solutionsMegaMenu'
import { LOGIN_HREF } from '@/features/marketing/constants/navigation'
import { MegaMenu, MegaMenuMobileList } from '@/shared/components/ui/MegaMenu'
import { Button } from '@/shared/components/ui/Button'
import { Logo } from '@/shared/components/ui/Logo'
import { cn } from '@/shared/lib/cn'
import { navLink, navLinkMobile } from '@/shared/lib/tw'

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const closeMobile = () => setMobileOpen(false)

  return (
    <div className="relative z-40">
      <header className="relative z-[45] flex items-center justify-between px-10 py-5 max-960:px-6 max-960:py-4 max-560:px-4 max-560:py-[14px]">
        <Logo href="/" />

        <nav
          className="flex items-center gap-7 max-960:hidden"
          aria-label="Main navigation"
        >
          <MegaMenu label="Solutions" config={SOLUTIONS_MEGA_MENU} />
          <MegaMenu label="Features" config={FEATURES_MEGA_MENU} />
          <a href="/pricing" className={navLink}>
            Pricing
          </a>
          <a href="#contact" className={navLink}>
            Contact Us
          </a>
        </nav>

        <div className="flex items-center gap-3 max-960:hidden">
          <Button variant="light" href={LOGIN_HREF}>
            Log in
          </Button>
          <Button variant="primary">Request demo</Button>
        </div>

        <button
          type="button"
          className="hidden size-10 items-center justify-center rounded-[10px] border border-line bg-white text-[18px] leading-none text-ink max-960:flex"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? '✕' : '☰'}
        </button>
      </header>

      <div
        className={cn(
          'absolute top-full right-0 left-0 border-b border-line bg-[rgba(250,251,253,0.98)] px-6 pt-4 pb-6 shadow-[0_12px_32px_rgba(16,24,40,0.08)]',
          mobileOpen ? 'block' : 'hidden',
        )}
      >
        <nav
          className="flex flex-col items-stretch gap-1"
          aria-label="Mobile navigation"
        >
          <MegaMenuMobileList
            label="Solutions"
            config={SOLUTIONS_MEGA_MENU}
            onItemSelect={closeMobile}
          />
          <MegaMenuMobileList
            label="Features"
            config={FEATURES_MEGA_MENU}
            onItemSelect={closeMobile}
          />
          <a
            href="/pricing"
            className={cn(navLink, navLinkMobile)}
            onClick={closeMobile}
          >
            Pricing
          </a>
          <a
            href="#contact"
            className={cn(navLink, navLinkMobile)}
            onClick={closeMobile}
          >
            Contact Us
          </a>
        </nav>
        <div className="mt-4 flex flex-col gap-2.5 [&_a]:w-full [&_button]:w-full">
          <Button variant="light" href={LOGIN_HREF}>
            Log in
          </Button>
          <Button variant="primary">Request demo</Button>
        </div>
      </div>
    </div>
  )
}

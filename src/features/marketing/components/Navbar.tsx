import { useEffect, useState } from 'react'
import { FEATURES_MEGA_MENU } from '@/features/marketing/constants/featuresMegaMenu'
import { SOLUTIONS_MEGA_MENU } from '@/features/marketing/constants/solutionsMegaMenu'
import { LOGIN_HREF } from '@/features/marketing/constants/navigation'
import { MegaMenu, MegaMenuMobileList } from '@/shared/components/ui/MegaMenu'
import { Button } from '@/shared/components/ui/Button'
import { Logo } from '@/shared/components/ui/Logo'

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
    <div className="header-wrap">
      <header>
        <Logo href="/" />

        <nav aria-label="Main navigation">
          <MegaMenu label="Solutions" config={SOLUTIONS_MEGA_MENU} />
          <MegaMenu label="Features" config={FEATURES_MEGA_MENU} />
          <a href="/pricing">Pricing</a>
          <a href="#contact">Contact Us</a>
        </nav>

        <div className="header-actions">
          <Button variant="light" href={LOGIN_HREF}>
            Log in
          </Button>
          <Button variant="primary">Request demo</Button>
        </div>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? '✕' : '☰'}
        </button>
      </header>

      <div className={`mobile-menu-panel${mobileOpen ? ' is-open' : ''}`}>
        <nav aria-label="Mobile navigation">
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
          <a href="/pricing" className="nav-link" onClick={closeMobile}>
            Pricing
          </a>
          <a href="#contact" className="nav-link" onClick={closeMobile}>
            Contact Us
          </a>
        </nav>
        <div className="header-actions">
          <Button variant="light" href={LOGIN_HREF}>
            Log in
          </Button>
          <Button variant="primary">Request demo</Button>
        </div>
      </div>
    </div>
  )
}

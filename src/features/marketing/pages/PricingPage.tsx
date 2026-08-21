import { Footer } from '@/features/marketing/components/Footer'
import { Navbar } from '@/features/marketing/components/Navbar'
import { CtaSection } from '@/features/marketing/components/sections/CtaSection'
import { PricingSection } from '@/features/marketing/components/sections/PricingSection'

export function PricingPage() {
  return (
    <>
      <div className="grid-bg pricing-page">
        <span className="deco" style={{ top: '180px', left: '48px' }} />
        <span
          className="deco"
          style={{ top: '320px', right: '56px', width: '100px', height: '130px' }}
        />
        <Navbar />
        <PricingSection />
      </div>
      <CtaSection />
      <Footer />
    </>
  )
}

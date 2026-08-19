import { Footer } from '@/features/marketing/components/Footer'
import { Navbar } from '@/features/marketing/components/Navbar'
import { CtaSection } from '@/features/marketing/components/sections/CtaSection'
import { PricingSection } from '@/features/marketing/components/sections/PricingSection'

export function PricingPage() {
  return (
    <>
      <div className="relative bg-[#fafbfd] bg-page-grid bg-size-page-grid pb-6">
        <span className="pointer-events-none absolute top-[180px] left-12 h-[96px] w-[120px] rounded-[18px] border-[1.5px] border-[rgba(230,75,180,0.5)] max-560:hidden" />
        <span className="pointer-events-none absolute top-[320px] right-14 h-[130px] w-[100px] rounded-[18px] border-[1.5px] border-[rgba(230,75,180,0.5)] max-560:hidden" />
        <Navbar />
        <PricingSection />
      </div>
      <CtaSection />
      <Footer />
    </>
  )
}

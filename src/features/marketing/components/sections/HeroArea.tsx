import { Navbar } from '@/features/marketing/components/Navbar'
import { AppPreviewSection } from '@/features/marketing/components/sections/AppPreviewSection'
import { HeroSection } from '@/features/marketing/components/sections/HeroSection'
import { LogoStrip } from '@/features/marketing/components/sections/LogoStrip'

export function HeroArea() {
  return (
    <div className="relative bg-[#fafbfd] bg-page-grid bg-size-page-grid">
      <span className="pointer-events-none absolute top-[230px] left-[60px] h-[96px] w-[120px] rounded-[18px] border-[1.5px] border-[rgba(230,75,180,0.5)] max-560:hidden" />
      <span className="pointer-events-none absolute top-[420px] right-[48px] h-[130px] w-[100px] rounded-[18px] border-[1.5px] border-[rgba(230,75,180,0.5)] max-560:hidden" />

      <Navbar />
      <HeroSection />
      <AppPreviewSection />
      <LogoStrip />
    </div>
  )
}

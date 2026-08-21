import { Navbar } from '@/features/marketing/components/Navbar'
import { AppPreviewSection } from '@/features/marketing/components/sections/AppPreviewSection'
import { HeroSection } from '@/features/marketing/components/sections/HeroSection'
import { LogoStrip } from '@/features/marketing/components/sections/LogoStrip'

export function HeroArea() {
  return (
    <div className="grid-bg">
      <span className="deco" style={{ top: '230px', left: '60px' }} />
      <span
        className="deco"
        style={{ top: '420px', right: '48px', width: '100px', height: '130px' }}
      />

      <Navbar />
      <HeroSection />
      <AppPreviewSection />
      <LogoStrip />
    </div>
  )
}

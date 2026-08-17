import { Footer } from '@/features/marketing/components/Footer'
import { CtaSection } from '@/features/marketing/components/sections/CtaSection'
import { FaqSection } from '@/features/marketing/components/sections/FaqSection'
import { FeaturesSection } from '@/features/marketing/components/sections/FeaturesSection'
import { GoalSection } from '@/features/marketing/components/sections/GoalSection'
import { HeroArea } from '@/features/marketing/components/sections/HeroArea'
import { PlatformSection } from '@/features/marketing/components/sections/PlatformSection'
import { TeamSection } from '@/features/marketing/components/sections/TeamSection'
import { UseCasesSection } from '@/features/marketing/components/sections/UseCasesSection'

export function LandingPage() {
  return (
    <>
      <HeroArea />
      <FeaturesSection />
      <PlatformSection />
      <GoalSection />
      <UseCasesSection />
      <TeamSection />
      <FaqSection />
      <CtaSection />
      <Footer />
    </>
  )
}

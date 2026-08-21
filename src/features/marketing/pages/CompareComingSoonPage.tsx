import { CompareHero } from '@/features/marketing/components/compare/CompareHero'
import { ComparePageShell } from '@/features/marketing/components/compare/ComparePageShell'
import { SIGNUP_HREF } from '@/features/marketing/constants/navigation'
import { Container } from '@/shared/components/ui/Container'
import { usePageMeta } from '@/shared/hooks/usePageMeta'

interface CompareComingSoonPageProps {
  competitor: string
  metaTitle: string
  metaDescription: string
}

export function CompareComingSoonPage({
  competitor,
  metaTitle,
  metaDescription,
}: CompareComingSoonPageProps) {
  usePageMeta({ title: metaTitle, description: metaDescription })

  return (
    <ComparePageShell
      ctaTitle="Build the app ChatGPT can only describe."
      ctaLabel="Get started"
      ctaHref={SIGNUP_HREF}
    >
      <CompareHero
        eyebrow={`CODERZ VS ${competitor.toUpperCase()}`}
        title={`Coderz vs ${competitor} — comparison coming soon`}
        subtitle={`We’re preparing a full breakdown. Meanwhile, see how Coderz ships full-stack apps with database and deployment included.`}
        ctaLabel="Get started"
        ctaHref={SIGNUP_HREF}
      />
      <section className="pb-section-y">
        <Container>
          <p className="mx-auto max-w-[480px] text-center text-[14px] leading-[1.7] text-body">
            Detailed comparison vs {competitor} is on the way. Explore{' '}
            <a href="/compare/vs-chatgpt" className="font-semibold text-brand hover:underline">
              Coderz vs ChatGPT
            </a>{' '}
            today.
          </p>
        </Container>
      </section>
    </ComparePageShell>
  )
}

import { CompareHero } from '@/features/marketing/components/compare/CompareHero'
import { CompareHighlights } from '@/features/marketing/components/compare/CompareHighlights'
import { ComparePageShell } from '@/features/marketing/components/compare/ComparePageShell'
import { CompareValueProp } from '@/features/marketing/components/compare/CompareValueProp'
import { CompareWhenToUse } from '@/features/marketing/components/compare/CompareWhenToUse'
import { ComparisonTable } from '@/features/marketing/components/compare/ComparisonTable'
import { COMPARE_PLATFORM_NAME } from '@/features/marketing/constants/compareVsChatgpt'
import {
  COMPARE_LOVABLE_NAME,
  VS_LOVABLE_CTA,
  VS_LOVABLE_HERO,
  VS_LOVABLE_HIGHLIGHTS,
  VS_LOVABLE_META,
  VS_LOVABLE_TABLE,
  VS_LOVABLE_VALUE,
  VS_LOVABLE_WHEN,
} from '@/features/marketing/constants/compareVsLovable'
import { usePageMeta } from '@/shared/hooks/usePageMeta'

export function VsLovablePage() {
  usePageMeta(VS_LOVABLE_META)

  return (
    <ComparePageShell
      ctaTitle={VS_LOVABLE_CTA.title}
      ctaLabel={VS_LOVABLE_CTA.ctaLabel}
      ctaHref={VS_LOVABLE_CTA.ctaHref}
      ctaSubtitle={VS_LOVABLE_CTA.subtitle}
    >
      <CompareHero {...VS_LOVABLE_HERO} />
      <CompareValueProp {...VS_LOVABLE_VALUE} />
      <CompareHighlights items={VS_LOVABLE_HIGHLIGHTS} />
      <ComparisonTable
        title={VS_LOVABLE_TABLE.title}
        rows={VS_LOVABLE_TABLE.rows}
        ourLabel={COMPARE_PLATFORM_NAME}
        theirLabel={COMPARE_LOVABLE_NAME}
      />
      <CompareWhenToUse {...VS_LOVABLE_WHEN} />
    </ComparePageShell>
  )
}

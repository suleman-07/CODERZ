import { CompareHero } from '@/features/marketing/components/compare/CompareHero'
import { CompareHighlights } from '@/features/marketing/components/compare/CompareHighlights'
import { ComparePageShell } from '@/features/marketing/components/compare/ComparePageShell'
import { CompareValueProp } from '@/features/marketing/components/compare/CompareValueProp'
import { CompareWhenToUse } from '@/features/marketing/components/compare/CompareWhenToUse'
import { ComparisonTable } from '@/features/marketing/components/compare/ComparisonTable'
import { COMPARE_PLATFORM_NAME } from '@/features/marketing/constants/compareVsChatgpt'
import {
  COMPARE_MANUS_NAME,
  VS_MANUS_CTA,
  VS_MANUS_HERO,
  VS_MANUS_HIGHLIGHTS,
  VS_MANUS_META,
  VS_MANUS_TABLE,
  VS_MANUS_VALUE,
  VS_MANUS_WHEN,
} from '@/features/marketing/constants/compareVsManus'
import { usePageMeta } from '@/shared/hooks/usePageMeta'

export function VsManusPage() {
  usePageMeta(VS_MANUS_META)

  return (
    <ComparePageShell
      ctaTitle={VS_MANUS_CTA.title}
      ctaLabel={VS_MANUS_CTA.ctaLabel}
      ctaHref={VS_MANUS_CTA.ctaHref}
      ctaSubtitle={VS_MANUS_CTA.subtitle}
    >
      <CompareHero {...VS_MANUS_HERO} />
      <CompareValueProp {...VS_MANUS_VALUE} />
      <CompareHighlights items={VS_MANUS_HIGHLIGHTS} />
      <ComparisonTable
        title={VS_MANUS_TABLE.title}
        rows={VS_MANUS_TABLE.rows}
        ourLabel={COMPARE_PLATFORM_NAME}
        theirLabel={COMPARE_MANUS_NAME}
      />
      <CompareWhenToUse {...VS_MANUS_WHEN} />
    </ComparePageShell>
  )
}

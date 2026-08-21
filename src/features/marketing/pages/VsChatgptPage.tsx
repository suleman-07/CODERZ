import { CompareHero } from '@/features/marketing/components/compare/CompareHero'
import { CompareHighlights } from '@/features/marketing/components/compare/CompareHighlights'
import { ComparePageShell } from '@/features/marketing/components/compare/ComparePageShell'
import { CompareValueProp } from '@/features/marketing/components/compare/CompareValueProp'
import { CompareWhenToUse } from '@/features/marketing/components/compare/CompareWhenToUse'
import { ComparisonTable } from '@/features/marketing/components/compare/ComparisonTable'
import {
  VS_CHATGPT_CTA,
  VS_CHATGPT_HERO,
  VS_CHATGPT_HIGHLIGHTS,
  VS_CHATGPT_META,
  VS_CHATGPT_TABLE,
  VS_CHATGPT_VALUE,
  VS_CHATGPT_WHEN,
} from '@/features/marketing/constants/compareVsChatgpt'
import { usePageMeta } from '@/shared/hooks/usePageMeta'

export function VsChatgptPage() {
  usePageMeta(VS_CHATGPT_META)

  return (
    <ComparePageShell
      ctaTitle={VS_CHATGPT_CTA.title}
      ctaLabel={VS_CHATGPT_CTA.ctaLabel}
      ctaHref={VS_CHATGPT_CTA.ctaHref}
      ctaSubtitle={VS_CHATGPT_CTA.subtitle}
    >
      <CompareHero {...VS_CHATGPT_HERO} />
      <CompareValueProp {...VS_CHATGPT_VALUE} />
      <CompareHighlights items={VS_CHATGPT_HIGHLIGHTS} />
      <ComparisonTable title={VS_CHATGPT_TABLE.title} rows={VS_CHATGPT_TABLE.rows} />
      <CompareWhenToUse {...VS_CHATGPT_WHEN} />
    </ComparePageShell>
  )
}

import { ArrowUpRight, Sparkles } from 'lucide-react'
import type { Template, TemplateTone } from '@/features/templates/types'
import { cn } from '@/shared/lib/cn'

interface TemplateCardProps {
  template: Template
  onUse: (template: Template) => void
}

const CATEGORY_LABEL: Record<Template['category'], string> = {
  landing: 'Landing',
  saas: 'SaaS',
  ecommerce: 'Ecommerce',
  dashboard: 'Dashboard',
  portfolio: 'Portfolio',
  internal: 'Internal',
}

const CANVAS_TONE: Record<TemplateTone, string> = {
  lavender: 'bg-[linear-gradient(160deg,#efe9ff,#f8fafc_70%)]',
  mint: 'bg-[linear-gradient(160deg,#dff7ef,#f8fafc_70%)]',
  sunset: 'bg-[linear-gradient(160deg,#ffe4f1,#fff7ed_70%)]',
  ocean: 'bg-[linear-gradient(160deg,#dcebff,#f8fafc_70%)]',
  sand: 'bg-[linear-gradient(160deg,#f4ebe0,#f8fafc_70%)]',
}

export function TemplateCard({ template, onUse }: TemplateCardProps) {
  return (
    <article className="overflow-hidden rounded-[18px] border border-line bg-white transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-[rgba(109,75,240,0.28)] hover:shadow-[0_12px_28px_rgba(16,24,40,0.08)]">
      <button
        type="button"
        className="block w-full cursor-pointer border-0 bg-transparent p-0 text-left"
        onClick={() => onUse(template)}
        aria-label={`Use ${template.name} template`}
      >
        <div
          className={cn(
            'relative h-[148px] px-4 pt-4',
            CANVAS_TONE[template.previewTone],
          )}
        >
          <div className="mb-2.5 flex gap-[5px]">
            <span className="h-[7px] w-[7px] rounded-full bg-[rgba(16,24,40,0.12)]" />
            <span className="h-[7px] w-[7px] rounded-full bg-[rgba(16,24,40,0.12)]" />
            <span className="h-[7px] w-[7px] rounded-full bg-[rgba(16,24,40,0.12)]" />
          </div>
          <div className="h-[110px] rounded-t-xl border border-b-0 border-[rgba(16,24,40,0.08)] bg-[rgba(255,255,255,0.78)] p-3">
            <div className="mb-3 h-2 w-[42%] rounded-full bg-[rgba(16,24,40,0.1)]" />
            <div className="grid h-[58px] grid-cols-[1.1fr_0.9fr_0.9fr] gap-2">
              <div className="rounded-[10px] bg-[rgba(109,75,240,0.1)]" />
              <div className="rounded-[10px] bg-[rgba(230,75,180,0.12)]" />
              <div className="rounded-[10px] bg-[rgba(16,24,40,0.06)]" />
            </div>
          </div>
          {(template.popular || template.new) && (
            <span
              className={cn(
                'absolute top-3 right-3 rounded-full bg-[rgba(16,24,40,0.78)] px-2 py-1 text-[11px] font-bold tracking-[0.02em] text-white',
                template.new && 'bg-brand',
              )}
            >
              {template.new ? 'New' : 'Popular'}
            </span>
          )}
        </div>
      </button>

      <div className="px-4 pt-[14px] pb-4">
        <div className="flex items-start justify-between gap-2.5">
          <h3 className="text-[15.5px] tracking-[-0.02em] text-ink">{template.name}</h3>
          <span className="shrink-0 text-xs font-650 text-muted">
            {CATEGORY_LABEL[template.category]}
          </span>
        </div>
        <p className="mt-1.5 min-h-[2.9em] text-[13px] leading-[1.45] text-muted">
          {template.description}
        </p>
        <div className="mt-[14px] flex items-center justify-between gap-2.5">
          <div className="flex min-w-0 flex-wrap gap-1.5">
            {template.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-soft px-2 py-1 text-[11.5px] font-semibold text-muted"
              >
                {tag}
              </span>
            ))}
          </div>
          <button
            type="button"
            className="inline-flex h-[30px] shrink-0 cursor-pointer items-center gap-1 rounded-[8px] border border-line bg-white px-2.5 font-[inherit] text-[12.5px] font-650 text-ink hover:border-[rgba(109,75,240,0.4)] hover:bg-lavender hover:text-brand"
            onClick={() => onUse(template)}
          >
            <Sparkles size={13} aria-hidden="true" />
            Use
            <ArrowUpRight size={13} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  )
}

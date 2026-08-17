import { ArrowUpRight, Sparkles } from 'lucide-react'
import type { Template } from '@/features/templates/types'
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

export function TemplateCard({ template, onUse }: TemplateCardProps) {
  return (
    <article className="template-card">
      <button
        type="button"
        className="template-card__preview"
        onClick={() => onUse(template)}
        aria-label={`Use ${template.name} template`}
      >
        <div
          className={cn(
            'template-card__canvas',
            `project-card__canvas--${template.previewTone}`,
          )}
        >
          <div className="project-card__window">
            <span />
            <span />
            <span />
          </div>
          <div className="project-card__ui">
            <div className="project-card__ui-bar" />
            <div className="project-card__ui-grid">
              <div />
              <div />
              <div />
            </div>
          </div>
          {(template.popular || template.new) && (
            <span
              className={cn(
                'template-card__badge',
                template.new && 'template-card__badge--new',
              )}
            >
              {template.new ? 'New' : 'Popular'}
            </span>
          )}
        </div>
      </button>

      <div className="template-card__body">
        <div className="template-card__title-row">
          <h3>{template.name}</h3>
          <span className="template-card__category">
            {CATEGORY_LABEL[template.category]}
          </span>
        </div>
        <p>{template.description}</p>
        <div className="template-card__meta">
          <div className="template-card__tags">
            {template.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <button
            type="button"
            className="template-card__use"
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

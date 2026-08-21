import { useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import {
  MOCK_TEMPLATES,
  TEMPLATE_CATEGORIES,
} from '@/features/templates/constants/templates'
import { TemplateCard } from '@/features/templates/components/TemplateCard'
import type { Template, TemplateCategory } from '@/features/templates/types'
import { cn } from '@/shared/lib/cn'

function parseCategory(value: string | null): TemplateCategory {
  const match = TEMPLATE_CATEGORIES.find((item) => item.id === value)
  return match?.id ?? 'all'
}

export function TemplatesPage() {
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const category = parseCategory(params.get('category'))
  const [query, setQuery] = useState('')

  const templates = useMemo(() => {
    return MOCK_TEMPLATES.filter((template) => {
      const matchesCategory =
        category === 'all' || template.category === category
      const q = query.trim().toLowerCase()
      const matchesQuery =
        !q ||
        template.name.toLowerCase().includes(q) ||
        template.description.toLowerCase().includes(q) ||
        template.tags.some((tag) => tag.toLowerCase().includes(q))
      return matchesCategory && matchesQuery
    })
  }, [category, query])

  const popularCount = MOCK_TEMPLATES.filter((t) => t.popular).length
  const newCount = MOCK_TEMPLATES.filter((t) => t.new).length

  function setCategory(next: TemplateCategory) {
    const nextParams = new URLSearchParams(params)
    if (next === 'all') nextParams.delete('category')
    else nextParams.set('category', next)
    setParams(nextParams, { replace: true })
  }

  function useTemplate(template: Template) {
    const nextId = `proj-${Date.now().toString(36)}`
    navigate(`/app/projects/${nextId}`, {
      state: {
        initialPrompt: template.prompt,
        mode: 'build',
        templateId: template.id,
        templateName: template.name,
      },
    })
  }

  return (
    <div className="templates-page">
      <header className="templates-page__header">
        <div>
          <p className="templates-page__eyebrow">Library</p>
          <h1>Templates</h1>
          <p className="templates-page__lead">
            Start faster with ready-made app shells. Pick a template and Flokana
            scaffolds the rest.
          </p>
        </div>
        <div className="templates-page__meta">
          <span>
            <strong>{MOCK_TEMPLATES.length}</strong> templates
          </span>
          <span>
            <strong>{popularCount}</strong> popular
          </span>
          <span>
            <strong>{newCount}</strong> new
          </span>
        </div>
      </header>

      <div className="templates-page__toolbar">
        <div
          className="templates-page__tabs"
          role="tablist"
          aria-label="Template categories"
        >
          {TEMPLATE_CATEGORIES.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={category === item.id}
              className={cn(
                'templates-page__tab',
                category === item.id && 'is-active',
              )}
              onClick={() => setCategory(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <label className="templates-page__search">
          <span className="sr-only">Search templates</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search templates…"
          />
        </label>
      </div>

      {templates.length === 0 ? (
        <div className="templates-page__empty">
          <h3>No templates match</h3>
          <p>Try another category or clear your search.</p>
        </div>
      ) : (
        <div className="templates-page__grid">
          {templates.map((template) => (
            <TemplateCard
              key={template.id}
              template={template}
              onUse={useTemplate}
            />
          ))}
        </div>
      )}
    </div>
  )
}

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
    <div className="mx-auto max-w-[1080px] px-8 pb-[72px] pt-9 max-960:px-5 max-960:pb-14 max-960:pt-7">
      <header className="mb-6 flex items-end justify-between gap-5 max-960:flex-col max-960:items-start">
        <div>
          <p className="mb-2 text-xs font-bold tracking-[0.04em] uppercase text-brand">
            Library
          </p>
          <h1 className="text-[clamp(28px,3.5vw,36px)] tracking-[-0.03em] text-ink">
            Templates
          </h1>
          <p className="mt-2 max-w-[48ch] text-[15px] leading-[1.5] text-body">
            Start faster with ready-made app shells. Pick a template and Flokana
            scaffolds the rest.
          </p>
        </div>
        <div className="flex shrink-0 gap-[14px] text-[13px] text-muted [&_strong]:font-bold [&_strong]:text-ink">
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

      <div className="mb-5 flex items-center justify-between gap-4 max-960:flex-col max-960:items-stretch">
        <div
          className="flex flex-wrap gap-2"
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
                'cursor-pointer rounded-full border border-transparent bg-transparent px-3 py-2 text-[13px] font-semibold text-muted',
                category === item.id && 'border-line bg-white text-ink',
              )}
              onClick={() => setCategory(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <label>
          <span className="sr-only">Search templates</span>
          <input
            className="w-[min(100%,240px)] rounded-full border border-line bg-white px-[14px] py-2.5 font-[inherit] text-[13px] outline-none focus:border-[rgba(109,75,240,0.4)] focus:shadow-[0_0_0_4px_var(--lavender-glow)] max-960:w-full"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search templates…"
          />
        </label>
      </div>

      {templates.length === 0 ? (
        <div className="rounded-[18px] border border-dashed border-line bg-[rgba(255,255,255,0.6)] px-5 py-12 text-center">
          <h3 className="text-base">No templates match</h3>
          <p className="mt-1.5 text-[13.5px] text-muted">
            Try another category or clear your search.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-4 max-1100:grid-cols-2 max-640:grid-cols-1">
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

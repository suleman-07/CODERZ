import { type FormEvent, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowUp, Mic, Paperclip, Plus, Sparkles } from 'lucide-react'
import { PROMPT_SUGGESTIONS } from '@/features/projects/constants/projects'
import { cn } from '@/shared/lib/cn'

type BuildMode = 'build' | 'plan'

function greetingForHour(hour: number) {
  if (hour < 12) return 'Good morning'
  if (hour < 18) return 'Good afternoon'
  return 'Good evening'
}

export function DashboardPrompt() {
  const navigate = useNavigate()
  const [prompt, setPrompt] = useState('')
  const [mode, setMode] = useState<BuildMode>('build')
  const greeting = useMemo(() => greetingForHour(new Date().getHours()), [])

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const nextId = `proj-${Date.now().toString(36)}`
    navigate(`/app/projects/${nextId}`, {
      state: { initialPrompt: prompt.trim() || PROMPT_SUGGESTIONS[0], mode },
    })
  }

  return (
    <section>
      <div className="mb-[22px] text-center">
        <p className="mb-2.5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand">
          <Sparkles size={14} aria-hidden="true" />
          {greeting}, Imran
        </p>
        <h1 className="text-[clamp(28px,4vw,40px)] leading-[1.15] tracking-[-0.03em]">
          What do you want to build?
        </h1>
        <p className="mt-2.5 text-[15px] text-body">
          Describe an app in plain English — Flokana generates the UI, backend, and live preview.
        </p>
      </div>

      <form
        className="rounded-[22px] border border-line bg-white p-[14px] shadow-[0_1px_2px_rgba(16,24,40,0.04),0_18px_40px_rgba(16,24,40,0.06)]"
        onSubmit={handleSubmit}
      >
        <div className="mb-2 flex gap-1.5">
          <button
            type="button"
            className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-[10px] border border-line bg-white text-muted"
            title="Attach files"
          >
            <Plus size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-[10px] border border-line bg-white text-muted"
            title="Attach"
          >
            <Paperclip size={16} aria-hidden="true" />
          </button>
        </div>

        <textarea
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          placeholder="e.g. A habit tracker with streaks, calendar heatmap, and dark mode…"
          rows={3}
          className="min-h-[84px] w-full resize-none border-0 bg-transparent text-[15px] leading-[1.5] text-ink outline-none placeholder:text-faint"
        />

        <div className="mt-2 flex items-center justify-between gap-3">
          <div
            className="inline-flex rounded-full border border-line bg-soft p-[3px]"
            role="group"
            aria-label="Build mode"
          >
            <button
              type="button"
              className={cn(
                'rounded-full border-0 bg-transparent px-3 py-1.5 text-12.5 font-semibold text-muted',
                mode === 'build' && 'bg-white text-ink shadow-[0_1px_2px_rgba(16,24,40,0.08)]',
              )}
              onClick={() => setMode('build')}
            >
              Build
            </button>
            <button
              type="button"
              className={cn(
                'rounded-full border-0 bg-transparent px-3 py-1.5 text-12.5 font-semibold text-muted',
                mode === 'plan' && 'bg-white text-ink shadow-[0_1px_2px_rgba(16,24,40,0.08)]',
              )}
              onClick={() => setMode('plan')}
            >
              Plan
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-[10px] border border-line bg-white text-muted"
              title="Voice input"
            >
              <Mic size={16} aria-hidden="true" />
            </button>
            <button
              type="submit"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border-0 bg-brand-grad text-white"
              aria-label="Start building"
            >
              <ArrowUp size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </form>

      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {PROMPT_SUGGESTIONS.map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            className="rounded-full border border-line bg-[rgba(255,255,255,0.8)] px-3 py-2 text-12.5 text-body hover:border-[rgba(109,75,240,0.35)] hover:bg-white hover:text-brand-dark"
            onClick={() => setPrompt(suggestion)}
          >
            {suggestion}
          </button>
        ))}
      </div>
    </section>
  )
}

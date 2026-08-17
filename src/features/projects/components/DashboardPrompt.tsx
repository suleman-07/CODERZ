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
    <section className="dash-prompt">
      <div className="dash-prompt__intro">
        <p className="dash-prompt__eyebrow">
          <Sparkles size={14} aria-hidden="true" />
          {greeting}, Imran
        </p>
        <h1>What do you want to build?</h1>
        <p className="dash-prompt__sub">
          Describe an app in plain English — Flokana generates the UI, backend, and live preview.
        </p>
      </div>

      <form className="dash-prompt__box" onSubmit={handleSubmit}>
        <div className="dash-prompt__toolbar">
          <button type="button" className="dash-prompt__icon-btn" title="Attach files">
            <Plus size={16} aria-hidden="true" />
          </button>
          <button type="button" className="dash-prompt__icon-btn" title="Attach">
            <Paperclip size={16} aria-hidden="true" />
          </button>
        </div>

        <textarea
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          placeholder="e.g. A habit tracker with streaks, calendar heatmap, and dark mode…"
          rows={3}
        />

        <div className="dash-prompt__footer">
          <div className="dash-prompt__modes" role="group" aria-label="Build mode">
            <button
              type="button"
              className={cn('dash-prompt__mode', mode === 'build' && 'is-active')}
              onClick={() => setMode('build')}
            >
              Build
            </button>
            <button
              type="button"
              className={cn('dash-prompt__mode', mode === 'plan' && 'is-active')}
              onClick={() => setMode('plan')}
            >
              Plan
            </button>
          </div>

          <div className="dash-prompt__actions">
            <button type="button" className="dash-prompt__icon-btn" title="Voice input">
              <Mic size={16} aria-hidden="true" />
            </button>
            <button
              type="submit"
              className="dash-prompt__send"
              aria-label="Start building"
            >
              <ArrowUp size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </form>

      <div className="dash-prompt__suggestions">
        {PROMPT_SUGGESTIONS.map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            onClick={() => setPrompt(suggestion)}
          >
            {suggestion}
          </button>
        ))}
      </div>
    </section>
  )
}

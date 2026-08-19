import { type FormEvent, useState } from 'react'
import {
  EMPTY_TICKET_DRAFT,
  TICKET_CATEGORIES,
  TICKET_PRIORITIES,
} from '@/features/support/constants/tickets'
import type { CreateTicketDraft, TicketCategory, TicketPriority } from '@/features/support/types'
import {
  settingsBannerError,
  settingsBtnGhost,
  settingsCard,
  settingsField,
  settingsInput,
  settingsSave,
  settingsSelect,
  settingsStack,
  settingsTextarea,
} from '@/features/settings/lib/tw'

interface CreateTicketFormProps {
  submitting: boolean
  onSubmit: (draft: CreateTicketDraft) => void
  onCancel: () => void
}

export function CreateTicketForm({
  submitting,
  onSubmit,
  onCancel,
}: CreateTicketFormProps) {
  const [draft, setDraft] = useState<CreateTicketDraft>(EMPTY_TICKET_DRAFT)
  const [error, setError] = useState('')

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const subject = draft.subject.trim()
    const description = draft.description.trim()

    if (subject.length < 4) {
      setError('Enter a subject of at least 4 characters.')
      return
    }
    if (description.length < 20) {
      setError('Describe the issue in at least 20 characters.')
      return
    }

    setError('')
    onSubmit({ ...draft, subject, description })
  }

  return (
    <form className={settingsStack} onSubmit={handleSubmit} noValidate>
      {error ? (
        <div className={settingsBannerError} role="alert">
          {error}
        </div>
      ) : null}

      <div className={settingsCard}>
        <label className={settingsField}>
          <span>Subject</span>
          <input
            className={settingsInput}
            value={draft.subject}
            placeholder="Short summary of the issue"
            onChange={(event) =>
              setDraft((prev) => ({ ...prev, subject: event.target.value }))
            }
          />
        </label>

        <div className="grid grid-cols-2 gap-3 max-900:grid-cols-1">
          <label className={settingsField}>
            <span>Category</span>
            <select
              className={settingsSelect}
              value={draft.category}
              onChange={(event) =>
                setDraft((prev) => ({
                  ...prev,
                  category: event.target.value as TicketCategory,
                }))
              }
            >
              {TICKET_CATEGORIES.map(([id, label]) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </select>
          </label>

          <label className={settingsField}>
            <span>Priority</span>
            <select
              className={settingsSelect}
              value={draft.priority}
              onChange={(event) =>
                setDraft((prev) => ({
                  ...prev,
                  priority: event.target.value as TicketPriority,
                }))
              }
            >
              {TICKET_PRIORITIES.map(([id, label]) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label className={settingsField}>
          <span>Description</span>
          <textarea
            className={settingsTextarea}
            rows={6}
            value={draft.description}
            placeholder="What happened, what you expected, and any steps to reproduce."
            onChange={(event) =>
              setDraft((prev) => ({ ...prev, description: event.target.value }))
            }
          />
        </label>
      </div>

      <div className="flex justify-end gap-2">
        <button
          type="button"
          className={settingsBtnGhost}
          onClick={onCancel}
          disabled={submitting}
        >
          Cancel
        </button>
        <button type="submit" className={settingsSave} disabled={submitting}>
          {submitting ? 'Submitting…' : 'Submit ticket'}
        </button>
      </div>
    </form>
  )
}

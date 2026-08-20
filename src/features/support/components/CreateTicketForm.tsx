import { type ChangeEvent, type FormEvent, useRef, useState } from 'react'
import { ImagePlus, X } from 'lucide-react'
import {
  EMPTY_TICKET_DRAFT,
  TICKET_CATEGORIES,
} from '@/features/support/constants/tickets'
import type { CreateTicketDraft, TicketCategory } from '@/features/support/types'
import { ThemeSelect } from '@/features/support/components/ThemeSelect'
import { readAvatarFile } from '@/features/settings/lib/storage'
import {
  settingsBannerError,
  settingsBtnGhost,
  settingsBtnPrimary,
  settingsCard,
  settingsField,
  settingsInput,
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
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const subject = draft.subject.trim()
    const description = draft.description.trim()

    if (!subject) {
      setError('Subject is required.')
      return
    }
    if (subject.length < 4) {
      setError('Enter a subject of at least 4 characters.')
      return
    }
    if (!draft.category) {
      setError('Category is required.')
      return
    }

    setError('')
    onSubmit({ ...draft, subject, description })
  }

  const handleImage = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return

    try {
      const imageDataUrl = await readAvatarFile(file)
      setDraft((prev) => ({
        ...prev,
        imageName: file.name,
        imageDataUrl,
      }))
      setError('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not attach that image.')
    }
  }

  const clearImage = () => {
    setDraft((prev) => ({
      ...prev,
      imageName: undefined,
      imageDataUrl: undefined,
    }))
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
          <span>
            Subject
            <span className="ml-1 text-[#d92d20]" aria-hidden="true">
              *
            </span>
          </span>
          <input
            className={settingsInput}
            value={draft.subject}
            placeholder="Short summary of the issue"
            required
            aria-required="true"
            onChange={(event) =>
              setDraft((prev) => ({ ...prev, subject: event.target.value }))
            }
          />
        </label>

        <div className={settingsField}>
          <span>
            Category
            <span className="ml-1 text-[#d92d20]" aria-hidden="true">
              *
            </span>
          </span>
          <ThemeSelect
            aria-label="Category"
            value={draft.category}
            options={TICKET_CATEGORIES}
            placeholder="Select a category"
            disabled={submitting}
            onChange={(category: TicketCategory) =>
              setDraft((prev) => ({ ...prev, category }))
            }
          />
        </div>

        <label className={settingsField}>
          <span>
            Description
            <span className="ml-1 font-medium text-muted">(Optional)</span>
          </span>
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

        <div className={settingsField}>
          <span>
            Screenshot
            <span className="ml-1 font-medium text-muted">(Optional)</span>
          </span>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif"
            className="sr-only"
            onChange={handleImage}
          />
          {draft.imageDataUrl ? (
            <div className="flex items-center gap-3 rounded-[11px] border border-line bg-soft p-2.5 dark:bg-[#121a2b]">
              <img
                src={draft.imageDataUrl}
                alt=""
                className="size-[56px] shrink-0 rounded-[8px] object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-650 text-ink">
                  {draft.imageName}
                </p>
                <p className="mt-0.5 text-[12px] text-muted">
                  PNG or JPG, up to 2MB
                </p>
              </div>
              <button
                type="button"
                className={settingsBtnGhost}
                onClick={clearImage}
                disabled={submitting}
                aria-label="Remove image"
              >
                <X size={14} aria-hidden />
                Remove
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="flex h-[88px] w-full items-center justify-center gap-2 rounded-[11px] border border-dashed border-line bg-soft px-3 text-[13.5px] font-medium text-muted transition-[border-color,background,color] duration-150 hover:border-[rgba(109,75,240,0.35)] hover:bg-lavender hover:text-brand-dark dark:bg-[#121a2b]"
              onClick={() => fileInputRef.current?.click()}
              disabled={submitting}
            >
              <ImagePlus size={18} aria-hidden />
              Upload one image
            </button>
          )}
        </div>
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
        <button
          type="submit"
          className={`${settingsBtnPrimary} h-[38px] px-[14px]`}
          disabled={submitting}
        >
          {submitting ? 'Submitting…' : 'Submit ticket'}
        </button>
      </div>
    </form>
  )
}

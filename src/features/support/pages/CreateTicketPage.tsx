import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { CreateTicketForm } from '@/features/support/components/CreateTicketForm'
import { SupportState } from '@/features/support/components/SupportState'
import { useSupport } from '@/features/support/hooks/useSupport'
import { useSettings } from '@/features/settings/hooks/useSettings'
import type { CreateTicketDraft } from '@/features/support/types'
import {
  pageEyebrow,
  pageHeader,
  pageLead,
  pageTitle,
  settingsBannerError,
  settingsBtnGhost,
  supportPage,
} from '@/features/settings/lib/tw'

export function CreateTicketPage() {
  const navigate = useNavigate()
  const { settings } = useSettings()
  const { status, error, reload, createTicket } = useSupport()
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const handleSubmit = (draft: CreateTicketDraft) => {
    setSubmitting(true)
    setSubmitError('')

    window.setTimeout(() => {
      try {
        const ticket = createTicket(draft, settings.profile.name)
        navigate(`/app/support/${ticket.id}`, { replace: true })
      } catch (err) {
        setSubmitError(
          err instanceof Error ? err.message : 'Could not create the ticket.',
        )
        setSubmitting(false)
      }
    }, 280)
  }

  return (
    <div className={supportPage}>
      <header className={pageHeader}>
        <div>
          <p className={pageEyebrow}>Help</p>
          <h1 className={pageTitle}>Create ticket</h1>
          <p className={pageLead}>
            Tell us what you need help with. We typically reply within one business day.
          </p>
        </div>
        <Link to="/app/support" className={settingsBtnGhost}>
          <ArrowLeft size={15} aria-hidden="true" />
          Back to tickets
        </Link>
      </header>

      {status === 'loading' ? (
        <SupportState
          variant="loading"
          title="Loading support"
          description="Getting your workspace ready to create a ticket."
        />
      ) : null}

      {status === 'error' ? (
        <SupportState
          variant="error"
          title="Support is unavailable"
          description={error || 'Tickets could not be loaded right now.'}
          actionLabel="Try again"
          onAction={reload}
        />
      ) : null}

      {status === 'ready' ? (
        <>
          {submitError ? (
            <div className={settingsBannerError} role="alert">
              {submitError}
            </div>
          ) : null}
          <CreateTicketForm
            submitting={submitting}
            onSubmit={handleSubmit}
            onCancel={() => navigate('/app/support')}
          />
        </>
      ) : null}
    </div>
  )
}

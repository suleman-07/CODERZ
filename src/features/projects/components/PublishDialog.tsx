import { useState } from 'react'
import { Check, Copy, ExternalLink, Globe2, Rocket } from 'lucide-react'
import { SettingsModal } from '@/features/settings/components/SettingsModal'
import type { ProjectStatus } from '@/features/projects/types'

interface PublishDialogProps {
  projectName: string
  publishUrl: string
  status: ProjectStatus
  onStatusChange: (status: ProjectStatus) => void
  onClose: () => void
}

export function PublishDialog({
  projectName,
  publishUrl,
  status,
  onStatusChange,
  onClose,
}: PublishDialogProps) {
  const [copied, setCopied] = useState(false)
  const [busy, setBusy] = useState(false)
  const isLive = status === 'published'

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(publishUrl)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1400)
    } catch {
      setCopied(false)
    }
  }

  function publish() {
    setBusy(true)
    window.setTimeout(() => {
      onStatusChange('published')
      setBusy(false)
    }, 700)
  }

  function unpublish() {
    setBusy(true)
    window.setTimeout(() => {
      onStatusChange('draft')
      setBusy(false)
    }, 500)
  }

  return (
    <SettingsModal
      title={isLive ? 'Project is live' : 'Publish project'}
      description={
        isLive
          ? `${projectName} is available at your Flokana subdomain.`
          : `Push ${projectName} to a public Flokana URL.`
      }
      onClose={onClose}
      footer={
        isLive ? (
          <>
            <button
              type="button"
              className="settings-btn settings-btn--ghost"
              onClick={unpublish}
              disabled={busy}
            >
              Unpublish
            </button>
            <a
              className="btn btn-primary"
              href={publishUrl}
              target="_blank"
              rel="noreferrer"
            >
              <ExternalLink size={14} aria-hidden="true" />
              Open live site
            </a>
          </>
        ) : (
          <>
            <button type="button" className="settings-btn settings-btn--ghost" onClick={onClose}>
              Cancel
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={publish}
              disabled={busy}
            >
              <Rocket size={14} aria-hidden="true" />
              {busy ? 'Publishing…' : 'Publish'}
            </button>
          </>
        )
      }
    >
      <div className="workspace-dialog__publish-card">
        <div className="workspace-dialog__publish-icon" aria-hidden="true">
          <Globe2 size={18} />
        </div>
        <div>
          <strong>{isLive ? 'Live on Flokana' : 'Ready to publish'}</strong>
          <p>
            {isLive
              ? 'Anyone with the link can open the latest published version.'
              : 'We’ll host this preview on your project subdomain.'}
          </p>
        </div>
        <span
          className={
            isLive
              ? 'workspace-dialog__badge workspace-dialog__badge--live'
              : 'workspace-dialog__badge'
          }
        >
          {isLive ? 'Published' : 'Draft'}
        </span>
      </div>

      <div className="workspace-dialog__section">
        <span className="settings-label">Public URL</span>
        <div className="workspace-dialog__link-row">
          <code>{publishUrl}</code>
          <button type="button" className="settings-btn settings-btn--ghost" onClick={copyLink}>
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      </div>

      {!isLive ? (
        <p className="workspace-dialog__hint">
          Publishing makes the current preview public. You can unpublish anytime.
        </p>
      ) : null}
    </SettingsModal>
  )
}

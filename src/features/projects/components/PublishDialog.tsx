import { useState } from 'react'
import { Check, Copy, ExternalLink, Globe2, Rocket } from 'lucide-react'
import { SettingsModal } from '@/features/settings/components/SettingsModal'
import type { ProjectStatus } from '@/features/projects/types'
import { cn } from '@/shared/lib/cn'

interface PublishDialogProps {
  projectName: string
  publishUrl: string
  status: ProjectStatus
  onStatusChange: (status: ProjectStatus) => void
  onClose: () => void
}

const ghostBtn =
  'inline-flex h-9 cursor-pointer items-center justify-center gap-[7px] rounded-[10px] border border-line bg-white px-3 text-[13px] font-650 text-ink transition-[background,border-color,color] duration-150 hover:enabled:border-[#ddd4ff] hover:enabled:bg-lavender hover:enabled:text-brand-dark disabled:cursor-not-allowed disabled:opacity-45 dark:border-line dark:bg-[#121a2b] dark:text-ink'

const primaryBtn =
  'inline-flex items-center justify-center gap-1.5 rounded-full border-0 bg-brand-grad px-5 py-[10px] text-sm font-semibold text-white hover:brightness-95'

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
              className={ghostBtn}
              onClick={unpublish}
              disabled={busy}
            >
              Unpublish
            </button>
            <a
              className={primaryBtn}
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
            <button type="button" className={ghostBtn} onClick={onClose}>
              Cancel
            </button>
            <button
              type="button"
              className={primaryBtn}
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
      <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-3 rounded-[14px] border border-line bg-[#faf9ff] p-3">
        <div
          className="grid h-9 w-9 place-items-center rounded-[10px] bg-[#efe9ff] text-brand"
          aria-hidden="true"
        >
          <Globe2 size={18} />
        </div>
        <div>
          <strong className="block text-13.5 font-bold tracking-[-0.01em]">
            {isLive ? 'Live on Flokana' : 'Ready to publish'}
          </strong>
          <p className="mt-[3px] mb-0 text-12.5 leading-[1.45] text-muted">
            {isLive
              ? 'Anyone with the link can open the latest published version.'
              : 'We’ll host this preview on your project subdomain.'}
          </p>
        </div>
        <span
          className={cn(
            'inline-flex h-6 items-center rounded-full px-2 text-[11.5px] font-bold',
            isLive ? 'bg-[#ecfdf3] text-[#027a48]' : 'bg-[#f2f4f7] text-[#667085]',
          )}
        >
          {isLive ? 'Published' : 'Draft'}
        </span>
      </div>

      <div className="grid gap-2">
        <span className="text-12.5 font-650 text-ink">Public URL</span>
        <div className="flex min-w-0 items-center gap-2 rounded-xl border border-line bg-soft py-2 pr-2 pl-3">
          <code className="min-w-0 flex-1 overflow-hidden text-ellipsis whitespace-nowrap font-mono text-[12px] text-[#344054]">
            {publishUrl}
          </code>
          <button
            type="button"
            className={cn(ghostBtn, 'h-[30px] shrink-0 gap-[5px] px-2.5')}
            onClick={copyLink}
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      </div>

      {!isLive ? (
        <p className="m-0 text-12.5 leading-[1.45] text-muted">
          Publishing makes the current preview public. You can unpublish anytime.
        </p>
      ) : null}
    </SettingsModal>
  )
}

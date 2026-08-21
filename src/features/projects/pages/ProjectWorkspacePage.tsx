import { type FormEvent, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import {
  ArrowUp,
  ChevronDown,
  Code2,
  ExternalLink,
  Eye,
  FileText,
  History,
  MessageSquarePlus,
  Mic,
  Monitor,
  MousePointer2,
  PanelLeftClose,
  PanelLeftOpen,
  Pencil,
  Plus,
  RefreshCw,
  Rocket,
  Share2,
  Smartphone,
  Sparkles,
  Tablet,
} from 'lucide-react'
import { CodePanel } from '@/features/projects/components/CodePanel'
import { PublishDialog } from '@/features/projects/components/PublishDialog'
import { PulsePreviewApp } from '@/features/projects/components/PulsePreviewApp'
import { SharePopover } from '@/features/projects/components/SharePopover'
import {
  DEFAULT_CHAT,
  MOCK_PROJECTS,
  PROJECT_CHAT,
} from '@/features/projects/constants/projects'
import type { ChatMessage, ProjectStatus } from '@/features/projects/types'
import { cn } from '@/shared/lib/cn'

interface LocationState {
  initialPrompt?: string
  mode?: 'build' | 'plan'
  templateId?: string
  templateName?: string
}

type WorkspaceView = 'preview' | 'code'
type DeviceMode = 'desktop' | 'tablet' | 'mobile'
type ChatMode = 'build' | 'plan'
type EditTool = 'select' | 'text' | 'annotate' | 'comment'

const SUGGESTIONS = [
  'Make the KPI cards denser',
  'Add a dark theme toggle',
  'Filter activity by team',
] as const

export function ProjectWorkspacePage() {
  const { projectId = '' } = useParams()
  const location = useLocation()
  const state = (location.state as LocationState | null) ?? null

  const project = MOCK_PROJECTS.find((item) => item.id === projectId)
  const projectName = project?.name ?? state?.templateName ?? 'New Flokana app'
  const previewHost = `${projectName.toLowerCase().replace(/\s+/g, '-')}.flokana.app`
  const publishUrl = `https://${previewHost}`
  const shareUrl = `${typeof window !== 'undefined' ? window.location.origin : ''}/app/projects/${projectId || 'new'}`

  const seedMessages = useMemo(() => {
    const base = PROJECT_CHAT[projectId] ?? [...DEFAULT_CHAT]
    if (!state?.initialPrompt) return base
    return [
      ...base,
      {
        id: `seed-${projectId}`,
        role: 'user' as const,
        content: state.initialPrompt,
        timestamp: 'Just now',
      },
      {
        id: `seed-a-${projectId}`,
        role: 'assistant' as const,
        content:
          state.mode === 'plan'
            ? 'Planning mode: I’ll outline the information architecture, screens, and data model before writing code.'
            : 'Got it — scaffolding the app shell and spinning up a live preview on the right.',
        timestamp: 'Just now',
      },
    ]
  }, [projectId, state?.initialPrompt, state?.mode])

  const [messages, setMessages] = useState<ChatMessage[]>(seedMessages)
  const [draft, setDraft] = useState('')
  const [chatOpen, setChatOpen] = useState(true)
  const [chatMode, setChatMode] = useState<ChatMode>(state?.mode ?? 'build')
  const [view, setView] = useState<WorkspaceView>('preview')
  const [device, setDevice] = useState<DeviceMode>('desktop')
  const [editTool, setEditTool] = useState<EditTool>('select')
  const [menuOpen, setMenuOpen] = useState(false)
  const [refreshKey, setRefreshKey] = useState(0)
  const [previewPath, setPreviewPath] = useState('/overview')
  const [dialog, setDialog] = useState<'share' | 'publish' | null>(null)
  const [publishStatus, setPublishStatus] = useState<ProjectStatus>(
    project?.status ?? 'draft',
  )
  const messagesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMessages(seedMessages)
  }, [seedMessages])

  useEffect(() => {
    setPublishStatus(project?.status ?? 'draft')
  }, [project?.status, projectId])

  useEffect(() => {
    const node = messagesRef.current
    if (!node) return
    node.scrollTop = node.scrollHeight
  }, [messages])

  function handleSend(event: FormEvent) {
    event.preventDefault()
    const content = draft.trim()
    if (!content) return

    const userMessage: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content,
      timestamp: 'Just now',
    }

    const assistantMessage: ChatMessage = {
      id: `a-${Date.now()}`,
      role: 'assistant',
      content:
        chatMode === 'plan'
          ? 'Noted for the plan. I’ll keep the structure clear before we implement.'
          : 'Updating the preview with your latest change. Check the canvas on the right — tell me what to refine next.',
      timestamp: 'Just now',
    }

    setMessages((prev) => [...prev, userMessage, assistantMessage])
    setDraft('')
  }

  return (
    <div className={cn('workspace', !chatOpen && 'workspace--chat-collapsed')}>
      <header className="workspace__topbar">
        <div className="workspace__top-left">
          <Link to="/app" className="workspace__brand" title="Back to dashboard">
            <span className="logo-mark">⁂</span>
          </Link>

          <div className="workspace__project">
            <button
              type="button"
              className={cn('workspace__project-btn', menuOpen && 'is-open')}
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
            >
              <span>
                <strong>{projectName}</strong>
                <small>
                  {publishStatus === 'published' ? 'Published' : 'Private draft'}
                </small>
              </span>
              <ChevronDown size={14} aria-hidden="true" />
            </button>

            {menuOpen ? (
              <div className="workspace__menu" role="menu">
                <button type="button" role="menuitem">
                  Project settings
                </button>
                <button type="button" role="menuitem">
                  Rename project
                </button>
                <button type="button" role="menuitem">
                  Remix this project
                </button>
                <Link to="/app/connectors" role="menuitem" onClick={() => setMenuOpen(false)}>
                  Project connectors
                </Link>
                <Link to="/app/projects" role="menuitem" onClick={() => setMenuOpen(false)}>
                  All projects
                </Link>
              </div>
            ) : null}
          </div>

          <button type="button" className="workspace__icon-btn" title="Version history">
            <History size={15} />
          </button>

          <button
            type="button"
            className="workspace__icon-btn"
            onClick={() => setChatOpen((open) => !open)}
            aria-label={chatOpen ? 'Collapse chat' : 'Expand chat'}
            title="Toggle chat (⌘B)"
          >
            {chatOpen ? <PanelLeftClose size={15} /> : <PanelLeftOpen size={15} />}
          </button>

          <div className="workspace__tabs" role="tablist" aria-label="Project views">
            <button
              type="button"
              role="tab"
              aria-selected={view === 'preview'}
              className={cn(view === 'preview' && 'is-active')}
              onClick={() => setView('preview')}
            >
              <Eye size={14} aria-hidden="true" />
              Preview
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={view === 'code'}
              className={cn(view === 'code' && 'is-active')}
              onClick={() => setView('code')}
            >
              <Code2 size={14} aria-hidden="true" />
              Code
            </button>
          </div>
        </div>

        <div className="workspace__top-right">
          <div className="workspace__avatars" aria-label="Collaborators">
            <span>IA</span>
            <span>MC</span>
            <button
              type="button"
              aria-label="Invite collaborator"
              onClick={() => setDialog((current) => (current === 'share' ? null : 'share'))}
            >
              <Plus size={12} />
            </button>
          </div>
          <div className="workspace__share">
            <button
              type="button"
              className={cn('workspace__ghost-btn', dialog === 'share' && 'is-open')}
              aria-expanded={dialog === 'share'}
              onClick={() => setDialog((current) => (current === 'share' ? null : 'share'))}
            >
              <Share2 size={14} aria-hidden="true" />
              Share
            </button>
            {dialog === 'share' ? (
              <SharePopover shareUrl={shareUrl} onClose={() => setDialog(null)} />
            ) : null}
          </div>
          <button
            type="button"
            className="btn btn-primary workspace__publish"
            onClick={() => setDialog('publish')}
          >
            <Rocket size={14} aria-hidden="true" />
            {publishStatus === 'published' ? 'Live' : 'Publish'}
          </button>
        </div>
      </header>

      <div className="workspace__body">
        {chatOpen ? (
          <section className="workspace__chat" aria-label="AI chat">
            <div className="workspace__messages" ref={messagesRef}>
              {messages.map((message, index) => {
                const isAssistant = message.role === 'assistant'
                const showActivity =
                  isAssistant &&
                  (message.id.startsWith('m') || message.id.startsWith('a-') || message.id.startsWith('seed-a'))

                return (
                  <div
                    key={message.id}
                    className={cn(
                      'workspace__message',
                      `workspace__message--${message.role}`,
                    )}
                  >
                    {isAssistant ? (
                      <span className="workspace__avatar" aria-hidden="true">
                        ⁂
                      </span>
                    ) : null}

                    <div className="workspace__bubble">
                      {isAssistant ? (
                        <div className="workspace__message-meta">
                          <strong>Flokana</strong>
                          <span>{message.timestamp}</span>
                        </div>
                      ) : null}

                      <p>{message.content}</p>

                      {showActivity && index > 0 ? (
                        <div className="workspace__activity">
                          <div className="workspace__activity-main">
                            <FileText size={13} aria-hidden="true" />
                            <span>Updated preview</span>
                            <em>3 files</em>
                          </div>
                          <div className="workspace__activity-actions">
                            <button type="button">Preview</button>
                            <button type="button">Undo</button>
                          </div>
                        </div>
                      ) : null}

                      {isAssistant ? (
                        <div className="workspace__response-actions">
                          <button type="button">Copy</button>
                          {index === messages.length - 1 ? (
                            <button type="button">Undo latest</button>
                          ) : (
                            <button type="button">Restore</button>
                          )}
                        </div>
                      ) : null}
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="workspace__chat-footer">
              {draft.trim() === '' ? (
                <div className="workspace__suggestions">
                  {SUGGESTIONS.map((item) => (
                    <button key={item} type="button" onClick={() => setDraft(item)}>
                      {item}
                    </button>
                  ))}
                </div>
              ) : null}

              <form className="workspace__composer" onSubmit={handleSend}>
                <textarea
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' && !event.shiftKey) {
                      event.preventDefault()
                      event.currentTarget.form?.requestSubmit()
                    }
                  }}
                  placeholder={
                    chatMode === 'plan'
                      ? 'Describe the plan, screens, or data model…'
                      : 'Ask Flokana to change the UI, data, or flow…'
                  }
                  rows={2}
                />

                <div className="workspace__composer-bar">
                  <div className="workspace__composer-tools">
                    <button type="button" title="Chat actions" aria-label="Chat actions">
                      <Plus size={16} />
                    </button>
                    <div
                      className="workspace__composer-modes"
                      role="group"
                      aria-label="Chat mode"
                    >
                      <button
                        type="button"
                        className={cn(chatMode === 'build' && 'is-active')}
                        onClick={() => setChatMode('build')}
                      >
                        Build
                      </button>
                      <button
                        type="button"
                        className={cn(chatMode === 'plan' && 'is-active')}
                        onClick={() => setChatMode('plan')}
                      >
                        Plan
                      </button>
                    </div>
                  </div>

                  <div className="workspace__composer-send">
                    <button type="button" title="Voice input" aria-label="Voice input">
                      <Mic size={15} />
                    </button>
                    <button
                      type="submit"
                      className="workspace__send"
                      aria-label="Send message"
                      disabled={!draft.trim()}
                    >
                      <ArrowUp size={16} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </section>
        ) : null}

        <section className="workspace__canvas" aria-label="Project canvas">
          {view === 'preview' ? (
            <div className="workspace__preview-shell">
              <div className="workspace__preview-bar">
                <div
                  className="workspace__devices"
                  role="group"
                  aria-label="Device size"
                >
                  <button
                    type="button"
                    className={cn(device === 'desktop' && 'is-active')}
                    aria-label="Desktop"
                    onClick={() => setDevice('desktop')}
                  >
                    <Monitor size={14} />
                  </button>
                  <button
                    type="button"
                    className={cn(device === 'tablet' && 'is-active')}
                    aria-label="Tablet"
                    onClick={() => setDevice('tablet')}
                  >
                    <Tablet size={14} />
                  </button>
                  <button
                    type="button"
                    className={cn(device === 'mobile' && 'is-active')}
                    aria-label="Mobile"
                    onClick={() => setDevice('mobile')}
                  >
                    <Smartphone size={14} />
                  </button>
                </div>

                <div className="workspace__url">
                  <span>
                    {previewHost}
                    {previewPath}
                  </span>
                </div>

                <div className="workspace__preview-actions">
                  <button
                    type="button"
                    title="Refresh preview"
                    onClick={() => {
                      setRefreshKey((value) => value + 1)
                      setPreviewPath('/overview')
                    }}
                  >
                    <RefreshCw size={14} />
                  </button>
                  <a
                    href={`https://${previewHost}`}
                    target="_blank"
                    rel="noreferrer"
                    title="Open in new tab"
                  >
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>

              <div
                key={refreshKey}
                className={cn(
                  'workspace__preview-stage',
                  `workspace__preview-stage--${project?.previewTone ?? 'lavender'}`,
                  `is-${device}`,
                )}
              >
                <div className={cn('workspace__device-frame', `is-${device}`)}>
                  <PulsePreviewApp
                    projectName={projectName}
                    onPathChange={setPreviewPath}
                  />
                </div>
              </div>

              <div className="workspace__editbar" role="toolbar" aria-label="Preview tools">
                <button
                  type="button"
                  className={cn(editTool === 'select' && 'is-active')}
                  onClick={() => setEditTool('select')}
                  title="Select elements"
                >
                  <MousePointer2 size={15} />
                </button>
                <button
                  type="button"
                  className={cn(editTool === 'text' && 'is-active')}
                  onClick={() => setEditTool('text')}
                  title="Edit text"
                >
                  <Pencil size={15} />
                </button>
                <button
                  type="button"
                  className={cn(editTool === 'annotate' && 'is-active')}
                  onClick={() => setEditTool('annotate')}
                  title="Draw annotation"
                >
                  <Sparkles size={15} />
                </button>
                <button
                  type="button"
                  className={cn(editTool === 'comment' && 'is-active')}
                  onClick={() => setEditTool('comment')}
                  title="Comment"
                >
                  <MessageSquarePlus size={15} />
                </button>
              </div>
            </div>
          ) : null}

          {view === 'code' ? <CodePanel projectName={projectName} /> : null}
        </section>
      </div>

      {dialog === 'publish' ? (
        <PublishDialog
          projectName={projectName}
          publishUrl={publishUrl}
          status={publishStatus}
          onStatusChange={setPublishStatus}
          onClose={() => setDialog(null)}
        />
      ) : null}
    </div>
  )
}

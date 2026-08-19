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

const STAGE_TONE: Record<string, string> = {
  lavender: 'bg-[linear-gradient(180deg,#f4f1ff,#f8fafc)]',
  mint: 'bg-[linear-gradient(180deg,#eafaf3,#f8fafc)]',
  sunset: 'bg-[linear-gradient(180deg,#fff1f7,#fff8f2)]',
  ocean: 'bg-[linear-gradient(180deg,#eef4ff,#f8fafc)]',
  sand: 'bg-[linear-gradient(180deg,#f7f1ea,#f8fafc)]',
}

const chromeBtn =
  'inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-[10px] border border-line bg-white text-12.5 font-semibold text-body no-underline'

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
    <div className="flex h-screen max-h-screen flex-col overflow-hidden bg-[#f3f4f7]">
      <header className="relative z-20 flex min-h-12 shrink-0 items-center justify-between gap-2.5 border-b border-line bg-[rgba(255,255,255,0.94)] px-2.5 py-1.5 backdrop-blur-[14px] max-960:flex-wrap">
        <div className="flex min-w-0 items-center gap-1.5">
          <Link to="/app" title="Back to dashboard">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-brand-grad text-[12px] text-white">
              ⁂
            </span>
          </Link>

          <div className="relative min-w-0">
            <button
              type="button"
              className={cn(
                'inline-flex max-w-[170px] cursor-pointer items-center gap-1 rounded-lg border border-transparent bg-transparent px-1.5 py-1 text-left text-ink',
                menuOpen && 'border-line bg-soft',
                'hover:border-line hover:bg-soft',
              )}
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
            >
              <span className="flex min-w-0 items-center gap-1.5">
                <strong className="overflow-hidden text-ellipsis whitespace-nowrap text-[13px]">
                  {projectName}
                </strong>
                <small className="shrink-0 rounded-full bg-[#f2f4f7] px-1.5 py-0.5 text-[10.5px] font-650 text-[#667085]">
                  {publishStatus === 'published' ? 'Published' : 'Private draft'}
                </small>
              </span>
              <ChevronDown size={14} aria-hidden="true" />
            </button>

            {menuOpen ? (
              <div
                className="absolute top-[calc(100%+6px)] left-0 z-30 grid min-w-[210px] rounded-xl border border-line bg-white p-1.5 shadow-[0_16px_40px_rgba(16,24,40,0.12)]"
                role="menu"
              >
                <button
                  type="button"
                  role="menuitem"
                  className="block w-full cursor-pointer rounded-lg border-0 bg-transparent px-2.5 py-[9px] text-left text-[13px] font-[550] text-ink hover:bg-soft"
                >
                  Project settings
                </button>
                <button
                  type="button"
                  role="menuitem"
                  className="block w-full cursor-pointer rounded-lg border-0 bg-transparent px-2.5 py-[9px] text-left text-[13px] font-[550] text-ink hover:bg-soft"
                >
                  Rename project
                </button>
                <button
                  type="button"
                  role="menuitem"
                  className="block w-full cursor-pointer rounded-lg border-0 bg-transparent px-2.5 py-[9px] text-left text-[13px] font-[550] text-ink hover:bg-soft"
                >
                  Remix this project
                </button>
                <Link
                  to="/app/connectors"
                  role="menuitem"
                  onClick={() => setMenuOpen(false)}
                  className="block w-full cursor-pointer rounded-lg border-0 bg-transparent px-2.5 py-[9px] text-left text-[13px] font-[550] text-ink no-underline hover:bg-soft"
                >
                  Project connectors
                </Link>
                <Link
                  to="/app/projects"
                  role="menuitem"
                  onClick={() => setMenuOpen(false)}
                  className="block w-full cursor-pointer rounded-lg border-0 bg-transparent px-2.5 py-[9px] text-left text-[13px] font-[550] text-ink no-underline hover:bg-soft"
                >
                  All projects
                </Link>
              </div>
            ) : null}
          </div>

          <button
            type="button"
            className={cn(chromeBtn, 'h-[30px] w-[30px] p-0')}
            title="Version history"
          >
            <History size={15} />
          </button>

          <button
            type="button"
            className={cn(chromeBtn, 'h-[30px] w-[30px] p-0')}
            onClick={() => setChatOpen((open) => !open)}
            aria-label={chatOpen ? 'Collapse chat' : 'Expand chat'}
            title="Toggle chat (⌘B)"
          >
            {chatOpen ? <PanelLeftClose size={15} /> : <PanelLeftOpen size={15} />}
          </button>

          <div
            className="ml-1 inline-flex items-center gap-px rounded-[9px] border border-[#eaecf0] bg-[#f2f4f7] p-0.5"
            role="tablist"
            aria-label="Project views"
          >
            <button
              type="button"
              role="tab"
              aria-selected={view === 'preview'}
              className={cn(
                'inline-flex cursor-pointer items-center gap-[5px] whitespace-nowrap rounded-[7px] border-0 bg-transparent px-[9px] py-[5px] text-[12px] font-650 text-[#667085]',
                view === 'preview' &&
                  'bg-white text-[#101828] shadow-[0_1px_2px_rgba(16,24,40,0.08)]',
              )}
              onClick={() => setView('preview')}
            >
              <Eye size={14} aria-hidden="true" />
              Preview
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={view === 'code'}
              className={cn(
                'inline-flex cursor-pointer items-center gap-[5px] whitespace-nowrap rounded-[7px] border-0 bg-transparent px-[9px] py-[5px] text-[12px] font-650 text-[#667085]',
                view === 'code' &&
                  'bg-white text-[#101828] shadow-[0_1px_2px_rgba(16,24,40,0.08)]',
              )}
              onClick={() => setView('code')}
            >
              <Code2 size={14} aria-hidden="true" />
              Code
            </button>
          </div>
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-1.5">
          <div className="flex items-center" aria-label="Collaborators">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#dbe4ff] text-[10px] font-[750] text-[#3538cd]">
              IA
            </span>
            <span className="-ml-1.5 inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#fce7f6] text-[10px] font-[750] text-[#c11574]">
              MC
            </span>
            <button
              type="button"
              aria-label="Invite collaborator"
              className="-ml-1.5 inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-soft text-[10px] font-[750] text-muted"
              onClick={() => setDialog((current) => (current === 'share' ? null : 'share'))}
            >
              <Plus size={12} />
            </button>
          </div>
          <div className="relative" data-share-root>
            <button
              type="button"
              className={cn(
                chromeBtn,
                'h-[30px] px-2.5 max-560:hidden',
                dialog === 'share' && 'bg-soft text-ink',
              )}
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
            className="inline-flex h-[30px] items-center justify-center gap-1.5 rounded-full border-0 bg-brand-grad px-[11px] py-0 text-12.5 font-semibold text-white hover:brightness-95"
            onClick={() => setDialog('publish')}
          >
            <Rocket size={14} aria-hidden="true" />
            {publishStatus === 'published' ? 'Live' : 'Publish'}
          </button>
        </div>
      </header>

      <div
        className={cn(
          'grid h-[calc(100vh-48px)] min-h-0 flex-1 overflow-hidden grid-cols-[minmax(320px,400px)_minmax(0,1fr)]',
          !chatOpen && 'grid-cols-1',
          'max-1100:grid-cols-[minmax(280px,340px)_1fr]',
          'max-960:grid-cols-1 max-960:overflow-auto',
        )}
      >
        {chatOpen ? (
          <section
            className="flex h-full min-h-0 flex-col overflow-hidden border-r border-[#eaecf0] bg-white max-960:h-[min(58vh,560px)] max-960:min-h-[360px] max-960:border-r-0 max-960:border-b max-960:border-line"
            aria-label="AI chat"
          >
            <div
              className="flex min-h-0 flex-1 flex-col gap-5 overflow-x-hidden overflow-y-auto overscroll-contain bg-white px-[18px] pt-5 pb-3"
              ref={messagesRef}
            >
              {messages.map((message, index) => {
                const isAssistant = message.role === 'assistant'
                const showActivity =
                  isAssistant &&
                  (message.id.startsWith('m') || message.id.startsWith('a-') || message.id.startsWith('seed-a'))

                return (
                  <div
                    key={message.id}
                    className={cn(
                      'flex w-full gap-2.5',
                      message.role === 'user' && 'justify-end',
                      isAssistant && 'group',
                    )}
                  >
                    {isAssistant ? (
                      <span
                        className="mt-px inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[9px] bg-[linear-gradient(135deg,#6d4bf0,#8b5cf6)] text-[12px] text-white shadow-[0_4px_10px_rgba(109,75,240,0.2)]"
                        aria-hidden="true"
                      >
                        ⁂
                      </span>
                    ) : null}

                    <div
                      className={cn(
                        'min-w-0 max-w-full',
                        message.role === 'user' &&
                          'max-w-[86%] rounded-[18px_18px_6px_18px] border border-[#e8e0ff] bg-[#f4f1ff] px-[14px] py-3 text-[#101828]',
                        isAssistant && 'flex-1 pt-px',
                      )}
                    >
                      {isAssistant ? (
                        <div className="mb-[5px] flex items-baseline gap-2">
                          <strong className="text-[13px] font-bold text-[#101828]">Flokana</strong>
                          <span className="text-11 text-[#98a2b3]">{message.timestamp}</span>
                        </div>
                      ) : null}

                      <p
                        className={cn(
                          'm-0 whitespace-pre-wrap text-sm leading-[1.6] text-[#344054]',
                          message.role === 'user' && 'text-[#1d2939]',
                        )}
                      >
                        {message.content}
                      </p>

                      {showActivity && index > 0 ? (
                        <div className="mt-3 overflow-hidden rounded-xl border border-[#eaecf0] bg-[#fafafa]">
                          <div className="flex items-center gap-2 px-3 py-2.5 text-12.5 font-650 text-[#1d2939]">
                            <FileText size={13} aria-hidden="true" />
                            <span>Updated preview</span>
                            <em className="ml-auto font-semibold not-italic text-[#98a2b3]">
                              3 files
                            </em>
                          </div>
                          <div className="flex gap-0 border-t border-[#eaecf0] bg-white">
                            <button
                              type="button"
                              className="flex-1 cursor-pointer border-0 bg-transparent px-2.5 py-2 text-[12px] font-650 text-[#667085] hover:bg-[#f9fafb] hover:text-[#101828]"
                            >
                              Preview
                            </button>
                            <button
                              type="button"
                              className="flex-1 cursor-pointer border-0 border-l border-[#eaecf0] bg-transparent px-2.5 py-2 text-[12px] font-650 text-[#667085] hover:bg-[#f9fafb] hover:text-[#101828]"
                            >
                              Undo
                            </button>
                          </div>
                        </div>
                      ) : null}

                      {isAssistant ? (
                        <div className="mt-2 flex flex-wrap gap-0.5 opacity-0 transition-opacity duration-150 ease-[ease] group-hover:opacity-100 group-focus-within:opacity-100">
                          <button
                            type="button"
                            className="cursor-pointer rounded-[7px] border-0 bg-transparent px-2 py-[5px] text-[12px] font-650 text-[#667085] hover:bg-[#f9fafb] hover:text-[#101828]"
                          >
                            Copy
                          </button>
                          {index === messages.length - 1 ? (
                            <button
                              type="button"
                              className="cursor-pointer rounded-[7px] border-0 bg-transparent px-2 py-[5px] text-[12px] font-650 text-[#667085] hover:bg-[#f9fafb] hover:text-[#101828]"
                            >
                              Undo latest
                            </button>
                          ) : (
                            <button
                              type="button"
                              className="cursor-pointer rounded-[7px] border-0 bg-transparent px-2 py-[5px] text-[12px] font-650 text-[#667085] hover:bg-[#f9fafb] hover:text-[#101828]"
                            >
                              Restore
                            </button>
                          )}
                        </div>
                      ) : null}
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="flex-none border-t border-[#f2f4f7] bg-white pt-1">
              {draft.trim() === '' ? (
                <div className="flex flex-wrap gap-2 bg-white px-[18px] py-2.5 pt-0.5">
                  {SUGGESTIONS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className="cursor-pointer rounded-full border border-[#eaecf0] bg-white px-3 py-[7px] text-[12px] font-[550] text-[#475467] transition-[border-color,background,color] duration-150 ease-[ease] hover:border-[#d6bbfb] hover:bg-[#f9f5ff] hover:text-[#6941c6]"
                      onClick={() => setDraft(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              ) : null}

              <form
                className="mx-[14px] mb-[14px] shrink-0 rounded-[18px] border border-[#eaecf0] bg-white px-3 pt-3 pb-2.5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_20px_rgba(16,24,40,0.04)] focus-within:border-[#d6bbfb] focus-within:shadow-[0_0_0_4px_rgba(109,75,240,0.1),0_8px_20px_rgba(16,24,40,0.04)]"
                onSubmit={handleSend}
              >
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
                  className="min-h-[52px] w-full resize-none border-0 bg-transparent text-sm leading-[1.5] text-[#101828] outline-none placeholder:text-[#98a2b3]"
                />

                <div className="mt-1.5 flex items-center justify-between gap-2.5">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      title="Chat actions"
                      aria-label="Chat actions"
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[9px] border-0 bg-transparent text-[#667085] hover:bg-[#f2f4f7] hover:text-[#101828]"
                    >
                      <Plus size={16} />
                    </button>
                    <div
                      className="inline-flex gap-0.5 rounded-full bg-[#f2f4f7] p-[3px]"
                      role="group"
                      aria-label="Chat mode"
                    >
                      <button
                        type="button"
                        className={cn(
                          'cursor-pointer rounded-full border-0 bg-transparent px-2.5 py-[5px] text-[12px] font-650 text-[#667085]',
                          chatMode === 'build' &&
                            'bg-white text-[#101828] shadow-[0_1px_2px_rgba(16,24,40,0.08)]',
                        )}
                        onClick={() => setChatMode('build')}
                      >
                        Build
                      </button>
                      <button
                        type="button"
                        className={cn(
                          'cursor-pointer rounded-full border-0 bg-transparent px-2.5 py-[5px] text-[12px] font-650 text-[#667085]',
                          chatMode === 'plan' &&
                            'bg-white text-[#101828] shadow-[0_1px_2px_rgba(16,24,40,0.08)]',
                        )}
                        onClick={() => setChatMode('plan')}
                      >
                        Plan
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      title="Voice input"
                      aria-label="Voice input"
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[9px] border-0 bg-transparent text-[#667085] hover:bg-[#f2f4f7] hover:text-[#101828]"
                    >
                      <Mic size={15} />
                    </button>
                    <button
                      type="submit"
                      className="inline-flex h-[34px] w-[34px] cursor-pointer items-center justify-center rounded-full border-0 bg-[linear-gradient(135deg,#6d4bf0,#8b5cf6)] text-white shadow-[0_4px_10px_rgba(109,75,240,0.28)] hover:enabled:brightness-105 disabled:cursor-default disabled:opacity-30 disabled:shadow-none"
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

        <section
          className="flex h-full min-h-0 min-w-0 flex-col overflow-hidden max-960:min-h-[560px]"
          aria-label="Project canvas"
        >
          {view === 'preview' ? (
            <div className="relative flex min-h-0 flex-1 flex-col px-3 pt-3 pb-16">
              <div className="mb-2.5 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2.5 max-960:grid-cols-[auto_1fr]">
                <div
                  className="inline-flex gap-0.5 rounded-[10px] border border-line bg-white p-[3px]"
                  role="group"
                  aria-label="Device size"
                >
                  <button
                    type="button"
                    className={cn(
                      'inline-flex h-7 w-[30px] cursor-pointer items-center justify-center rounded-[7px] border-0 bg-transparent text-muted',
                      device === 'desktop' && 'bg-soft text-ink',
                    )}
                    aria-label="Desktop"
                    onClick={() => setDevice('desktop')}
                  >
                    <Monitor size={14} />
                  </button>
                  <button
                    type="button"
                    className={cn(
                      'inline-flex h-7 w-[30px] cursor-pointer items-center justify-center rounded-[7px] border-0 bg-transparent text-muted',
                      device === 'tablet' && 'bg-soft text-ink',
                    )}
                    aria-label="Tablet"
                    onClick={() => setDevice('tablet')}
                  >
                    <Tablet size={14} />
                  </button>
                  <button
                    type="button"
                    className={cn(
                      'inline-flex h-7 w-[30px] cursor-pointer items-center justify-center rounded-[7px] border-0 bg-transparent text-muted',
                      device === 'mobile' && 'bg-soft text-ink',
                    )}
                    aria-label="Mobile"
                    onClick={() => setDevice('mobile')}
                  >
                    <Smartphone size={14} />
                  </button>
                </div>

                <div className="flex h-[34px] items-center overflow-hidden text-ellipsis whitespace-nowrap rounded-[10px] border border-line bg-white px-3 text-12.5 text-muted">
                  <span>
                    {previewHost}
                    {previewPath}
                  </span>
                </div>

                <div className="flex gap-1.5 max-960:hidden">
                  <button
                    type="button"
                    title="Refresh preview"
                    className={cn(chromeBtn, 'h-[34px] w-[34px] p-0')}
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
                    className={cn(chromeBtn, 'h-[34px] w-[34px] p-0')}
                  >
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>

              <div
                key={refreshKey}
                className={cn(
                  'flex min-h-0 flex-1 items-stretch justify-center overflow-auto rounded-2xl border border-line p-[14px]',
                  STAGE_TONE[project?.previewTone ?? 'lavender'],
                )}
              >
                <div
                  className={cn(
                    'group/device h-full w-full transition-[width] duration-200 ease-[ease]',
                    device === 'tablet' && 'w-[min(100%,820px)]',
                    device === 'mobile' &&
                      'w-[min(100%,390px)] overflow-hidden rounded-[24px] border border-[rgba(16,24,40,0.12)] shadow-[0_18px_40px_rgba(16,24,40,0.1)]',
                  )}
                  data-device={device}
                >
                  <PulsePreviewApp
                    projectName={projectName}
                    onPathChange={setPreviewPath}
                  />
                </div>
              </div>

              <div
                className="absolute bottom-[18px] left-1/2 z-[5] inline-flex -translate-x-1/2 gap-1 rounded-full border border-line bg-[rgba(255,255,255,0.96)] p-1.5 shadow-[0_12px_30px_rgba(16,24,40,0.14)] backdrop-blur-[10px]"
                role="toolbar"
                aria-label="Preview tools"
              >
                <button
                  type="button"
                  className={cn(
                    'inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-muted hover:bg-ink hover:text-white',
                    editTool === 'select' && 'bg-ink text-white',
                  )}
                  onClick={() => setEditTool('select')}
                  title="Select elements"
                >
                  <MousePointer2 size={15} />
                </button>
                <button
                  type="button"
                  className={cn(
                    'inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-muted hover:bg-ink hover:text-white',
                    editTool === 'text' && 'bg-ink text-white',
                  )}
                  onClick={() => setEditTool('text')}
                  title="Edit text"
                >
                  <Pencil size={15} />
                </button>
                <button
                  type="button"
                  className={cn(
                    'inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-muted hover:bg-ink hover:text-white',
                    editTool === 'annotate' && 'bg-ink text-white',
                  )}
                  onClick={() => setEditTool('annotate')}
                  title="Draw annotation"
                >
                  <Sparkles size={15} />
                </button>
                <button
                  type="button"
                  className={cn(
                    'inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-muted hover:bg-ink hover:text-white',
                    editTool === 'comment' && 'bg-ink text-white',
                  )}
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

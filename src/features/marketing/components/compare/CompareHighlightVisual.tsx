import type { ReactNode } from 'react'
import type { HighlightVisual } from '@/features/marketing/constants/compareVsChatgpt'
import { cn } from '@/shared/lib/cn'

function Frame({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-[20px] border border-line bg-[#fafbfd] p-5 shadow-preview max-560:p-4',
        className,
      )}
    >
      {children}
    </div>
  )
}

function FullstackVisual() {
  return (
    <Frame>
      <div className="mb-3 flex items-center gap-2 text-[11px] font-semibold text-muted">
        <span className="size-2 rounded-full bg-brand" />
        Generated application
      </div>
      <div className="grid grid-cols-3 gap-2.5 max-560:grid-cols-3">
        {['Frontend', 'Database', 'Deploy'].map((layer, i) => (
          <div
            key={layer}
            className="rounded-[12px] border border-line bg-white px-3 py-4 text-center shadow-[0_1px_2px_rgba(16,24,40,0.04)]"
          >
            <div
              className={cn(
                'mx-auto mb-2 size-8 rounded-[10px]',
                i === 0 && 'bg-lavender',
                i === 1 && 'bg-[#ecfdf3]',
                i === 2 && 'bg-[rgba(230,75,180,0.12)]',
              )}
            />
            <div className="text-[11px] font-semibold text-ink">{layer}</div>
            <div className="mt-1 text-[10px] text-faint">Included</div>
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-[12px] border border-[rgba(109,75,240,0.2)] bg-white px-3 py-2.5 text-[11.5px] text-body">
        <span className="font-semibold text-brand">Prompt:</span> Build a SaaS
        billing dashboard with auth
      </div>
    </Frame>
  )
}

function FrontendVisual() {
  return (
    <Frame>
      <div className="overflow-hidden rounded-[14px] border border-line bg-white">
        <div className="flex items-center justify-between border-b border-line px-3 py-2.5">
          <span className="text-[11px] font-semibold text-ink">Dashboard</span>
          <span className="rounded-full bg-brand px-2 py-0.5 text-[9px] font-semibold text-white">
            Live
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2 p-3">
          <div className="rounded-[10px] bg-soft p-3">
            <div className="text-[10px] text-muted">Active users</div>
            <div className="mt-1 text-[18px] font-semibold text-ink">2,481</div>
          </div>
          <div className="rounded-[10px] bg-soft p-3">
            <div className="text-[10px] text-muted">MRR</div>
            <div className="mt-1 text-[18px] font-semibold text-ink">$18.4k</div>
          </div>
          <div className="col-span-2 h-16 rounded-[10px] bg-[linear-gradient(135deg,#f4f1ff_0%,#fff_55%,#fdf2f8_100%)]" />
        </div>
      </div>
    </Frame>
  )
}

function BackendVisual() {
  return (
    <Frame>
      <div className="space-y-2 font-mono text-[11px]">
        {[
          { method: 'POST', path: '/api/auth/signup' },
          { method: 'GET', path: '/api/projects' },
          { method: 'POST', path: '/api/billing/checkout' },
        ].map((row) => (
          <div
            key={row.path}
            className="flex items-center gap-2 rounded-[10px] border border-line bg-white px-3 py-2.5"
          >
            <span className="rounded-md bg-lavender px-1.5 py-0.5 text-[10px] font-bold text-brand">
              {row.method}
            </span>
            <span className="truncate text-ink">{row.path}</span>
            <span className="ml-auto text-[10px] font-semibold text-[#027a48]">200</span>
          </div>
        ))}
      </div>
    </Frame>
  )
}

function DatabaseVisual() {
  return (
    <Frame>
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2 text-[11px] font-semibold text-muted">
          <span className="size-2 rounded-full bg-[#12b76a]" />
          Database provisioned
        </div>
        <span className="rounded-full bg-[#ecfdf3] px-2 py-0.5 text-[10px] font-semibold text-[#027a48]">
          Connected
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2.5">
        {['Users', 'Projects', 'Plans', 'Credits'].map((table) => (
          <div
            key={table}
            className="rounded-[12px] border border-line bg-white px-3 py-3"
          >
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-brand" />
              <span className="text-[12px] font-semibold text-ink">{table}</span>
            </div>
            <div className="mt-2 space-y-1">
              <div className="h-1.5 w-[70%] rounded-full bg-soft" />
              <div className="h-1.5 w-[50%] rounded-full bg-soft" />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-[12px] border border-line bg-white px-3 py-2.5 text-[11.5px] text-body">
        Schema + hosting + app wiring — included in Coderz
      </div>
    </Frame>
  )
}

function DeployVisual() {
  return (
    <Frame>
      <div className="rounded-[14px] border border-line bg-white p-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="text-[11px] font-semibold text-muted">Production</div>
            <div className="mt-1 text-[14px] font-semibold text-ink">
              app.yourproduct.com
            </div>
          </div>
          <span className="rounded-full bg-[#ecfdf3] px-2.5 py-1 text-[10px] font-semibold text-[#027a48]">
            Live
          </span>
        </div>
        <div className="mt-4 space-y-2">
          {[
            { label: 'Build', status: 'Done' },
            { label: 'Database migrate', status: 'Done' },
            { label: 'Deploy', status: 'Done' },
          ].map((step) => (
            <div
              key={step.label}
              className="flex items-center justify-between rounded-[10px] bg-soft px-3 py-2.5"
            >
              <span className="text-[12px] font-medium text-ink">{step.label}</span>
              <span className="text-[11px] font-semibold text-[#027a48]">{step.status}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 h-9 rounded-full bg-brand-grad text-center text-[12px] font-semibold leading-9 text-white">
          Deploy from Coderz
        </div>
      </div>
    </Frame>
  )
}

function PreviewVisual() {
  return (
    <Frame>
      <div className="rounded-[14px] border border-line bg-white p-3">
        <div className="mb-3 flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-[#f04438]" />
          <span className="size-2.5 rounded-full bg-[#f79009]" />
          <span className="size-2.5 rounded-full bg-[#12b76a]" />
          <span className="ml-2 text-[10px] text-muted">preview.coderz.app</span>
        </div>
        <div className="rounded-[10px] bg-soft p-4">
          <div className="h-3 w-1/3 rounded-full bg-[#d0d5dd]" />
          <div className="mt-3 overflow-hidden rounded-[10px] bg-[#0f172a] px-3 py-2.5 shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
            <pre className="font-mono text-[10px] leading-[1.55] text-[#e2e8f0]">
              <code>
                <span className="text-[#94a3b8]">// Generated full-stack route</span>
                {'\n'}
                <span className="text-[#c084fc]">export async function</span>
                <span className="text-white"> GET</span>
                <span className="text-[#67e8f9]">()</span>
                <span className="text-white"> {'{'}</span>
                {'\n'}
                <span className="text-white">{'  '}</span>
                <span className="text-[#c084fc]">const</span>
                <span className="text-white"> projects </span>
                <span className="text-[#c084fc]">= await</span>
                <span className="text-[#67e8f9]"> db</span>
                <span className="text-white">.projects.</span>
                <span className="text-[#f9a8d4]">findMany</span>
                <span className="text-white">()</span>
                {'\n'}
                <span className="text-white">{'  '}</span>
                <span className="text-[#c084fc]">return</span>
                <span className="text-[#67e8f9]"> Response</span>
                <span className="text-white">.</span>
                <span className="text-[#f9a8d4]">json</span>
                <span className="text-white">(projects)</span>
                {'\n'}
                <span className="text-white">{'}'}</span>
              </code>
            </pre>
          </div>
          <div className="mt-3 flex gap-2">
            <div className="h-8 flex-1 rounded-full bg-brand-grad" />
            <div className="h-8 flex-1 rounded-full border border-line bg-white" />
          </div>
        </div>
      </div>
    </Frame>
  )
}

const VISUALS: Record<HighlightVisual, () => ReactNode> = {
  fullstack: FullstackVisual,
  frontend: FrontendVisual,
  backend: BackendVisual,
  database: DatabaseVisual,
  preview: PreviewVisual,
  deploy: DeployVisual,
}

export function CompareHighlightVisual({ type }: { type: HighlightVisual }) {
  return <>{VISUALS[type]()}</>
}

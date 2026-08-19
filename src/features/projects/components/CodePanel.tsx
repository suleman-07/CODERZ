import { useMemo, useState, type ReactNode } from 'react'
import {
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  Download,
  FileCode2,
  Folder,
  FolderOpen,
  Search,
} from 'lucide-react'
import { cn } from '@/shared/lib/cn'

interface CodeFile {
  id: string
  name: string
  path: string
  language: 'tsx' | 'ts' | 'css' | 'json'
  content: string
}

interface CodeFolder {
  id: string
  name: string
  children: Array<CodeFolder | { file: CodeFile }>
}

function buildProjectFiles(projectName: string): CodeFile[] {
  return [
    {
      id: 'app',
      name: 'App.tsx',
      path: 'src/App.tsx',
      language: 'tsx',
      content: `import { Shell } from './components/Shell'
import { TopBar } from './components/TopBar'
import { KpiStrip } from './components/KpiStrip'
import { TrendChart } from './components/TrendChart'
import { ActivityTable } from './components/ActivityTable'
import { metrics, series, rows } from './data/mock'

export default function App() {
  return (
    <Shell title="${projectName}">
      <TopBar range="7d" />
      <KpiStrip metrics={metrics} />
      <TrendChart data={series} />
      <ActivityTable data={rows} />
    </Shell>
  )
}
`,
    },
    {
      id: 'shell',
      name: 'Shell.tsx',
      path: 'src/components/Shell.tsx',
      language: 'tsx',
      content: `import type { ReactNode } from 'react'

interface ShellProps {
  title: string
  children: ReactNode
}

export function Shell({ title, children }: ShellProps) {
  return (
    <div className="shell">
      <aside className="shell__nav">
        <strong>{title}</strong>
        <a className="is-active" href="#overview">Overview</a>
        <a href="#activity">Activity</a>
        <a href="#reports">Reports</a>
        <a href="#settings">Settings</a>
      </aside>
      <main className="shell__main">{children}</main>
    </div>
  )
}
`,
    },
    {
      id: 'dashboard',
      name: 'Dashboard.tsx',
      path: 'src/components/Dashboard.tsx',
      language: 'tsx',
      content: `import { KpiStrip } from './KpiStrip'
import { TrendChart } from './TrendChart'
import { ActivityTable } from './ActivityTable'

export function Dashboard() {
  return (
    <section className="dashboard">
      <header>
        <p>Analytics</p>
        <h1>Welcome back</h1>
      </header>
      <KpiStrip />
      <TrendChart />
      <ActivityTable />
    </section>
  )
}
`,
    },
    {
      id: 'activity',
      name: 'ActivityTable.tsx',
      path: 'src/components/ActivityTable.tsx',
      language: 'tsx',
      content: `interface ActivityRow {
  id: string
  label: string
  status: 'new' | 'done' | 'pending'
  time: string
}

interface ActivityTableProps {
  data?: ActivityRow[]
}

export function ActivityTable({ data = [] }: ActivityTableProps) {
  return (
    <div className="activity-table">
      <div className="activity-table__head">
        <span>Activity</span>
        <span>Status</span>
        <span>Time</span>
      </div>
      {data.map((row) => (
        <div key={row.id} className="activity-table__row">
          <span>{row.label}</span>
          <span data-status={row.status}>{row.status}</span>
          <span>{row.time}</span>
        </div>
      ))}
    </div>
  )
}
`,
    },
    {
      id: 'theme',
      name: 'theme.css',
      path: 'src/styles/theme.css',
      language: 'css',
      content: `:root {
  --ink: #101828;
  --muted: #667085;
  --line: #eaecf0;
  --lavender: #f4f1ff;
  --blue: #6d4bf0;
}

.shell {
  display: grid;
  grid-template-columns: 180px 1fr;
  min-height: 100vh;
  background: #fff;
}

.shell__nav {
  padding: 14px 10px;
  border-right: 1px solid var(--line);
  background: #fcfcfd;
}

.shell__nav a.is-active {
  background: var(--lavender);
  color: var(--blue);
}
`,
    },
    {
      id: 'package',
      name: 'package.json',
      path: 'package.json',
      language: 'json',
      content: `{
  "name": "${projectName.toLowerCase().replace(/\\s+/g, '-')}",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  }
}
`,
    },
  ]
}

function buildTree(files: CodeFile[]): CodeFolder {
  return {
    id: 'root',
    name: 'project',
    children: [
      {
        id: 'src',
        name: 'src',
        children: [
          { file: files[0] },
          {
            id: 'components',
            name: 'components',
            children: [
              { file: files[1] },
              { file: files[2] },
              { file: files[3] },
            ],
          },
          {
            id: 'styles',
            name: 'styles',
            children: [{ file: files[4] }],
          },
        ],
      },
      { file: files[5] },
    ],
  }
}

function isFolder(
  node: CodeFolder | { file: CodeFile },
): node is CodeFolder {
  return 'children' in node
}

interface CodePanelProps {
  projectName: string
}

export function CodePanel({ projectName }: CodePanelProps) {
  const files = useMemo(() => buildProjectFiles(projectName), [projectName])
  const tree = useMemo(() => buildTree(files), [files])

  const [activeId, setActiveId] = useState(files[0].id)
  const [openTabs, setOpenTabs] = useState<string[]>([files[0].id])
  const [expanded, setExpanded] = useState<Set<string>>(
    () => new Set(['src', 'components', 'styles']),
  )
  const [query, setQuery] = useState('')
  const [copied, setCopied] = useState(false)

  const activeFile = files.find((file) => file.id === activeId) ?? files[0]
  const lines = activeFile.content.replace(/\n$/, '').split('\n')

  const filteredFiles = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return null
    return files.filter(
      (file) =>
        file.name.toLowerCase().includes(q) ||
        file.path.toLowerCase().includes(q),
    )
  }, [files, query])

  function openFile(id: string) {
    setActiveId(id)
    setOpenTabs((tabs) => (tabs.includes(id) ? tabs : [...tabs, id]))
  }

  function closeTab(id: string) {
    setOpenTabs((tabs) => {
      const next = tabs.filter((tab) => tab !== id)
      if (id === activeId) {
        setActiveId(next[next.length - 1] ?? files[0].id)
      }
      return next.length > 0 ? next : [files[0].id]
    })
  }

  function toggleFolder(id: string) {
    setExpanded((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  async function copyFile() {
    try {
      await navigator.clipboard.writeText(activeFile.content)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1400)
    } catch {
      setCopied(false)
    }
  }

  function renderNode(
    node: CodeFolder | { file: CodeFile },
    depth: number,
  ): ReactNode {
    if (!isFolder(node)) {
      const { file } = node
      return (
        <button
          key={file.id}
          type="button"
          className={cn(
            'flex w-full cursor-pointer items-center gap-[7px] rounded-[7px] border-0 bg-transparent px-2 py-1.5 text-left text-12.5 text-[#344054] hover:bg-[#f2f4f7] hover:text-[#101828]',
            activeId === file.id && 'bg-[#efe9ff] text-[#5b35d5]',
          )}
          style={{ paddingLeft: 10 + depth * 12 }}
          onClick={() => openFile(file.id)}
        >
          <FileCode2 size={13} aria-hidden="true" />
          <span>{file.name}</span>
        </button>
      )
    }

    const open = expanded.has(node.id)
    return (
      <div key={node.id}>
        <button
          type="button"
          className="flex w-full cursor-pointer items-center gap-[7px] rounded-[7px] border-0 bg-transparent px-2 py-1.5 text-left text-12.5 font-650 text-[#667085] hover:bg-[#f2f4f7] hover:text-[#101828]"
          style={{ paddingLeft: 10 + depth * 12 }}
          onClick={() => toggleFolder(node.id)}
        >
          {open ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
          {open ? <FolderOpen size={13} /> : <Folder size={13} />}
          <span>{node.name}</span>
        </button>
        {open
          ? node.children.map((child) => renderNode(child, depth + 1))
          : null}
      </div>
    )
  }

  return (
    <div className="grid min-h-0 flex-1 grid-cols-[240px_minmax(0,1fr)] bg-white text-[#101828] max-960:grid-cols-1">
      <aside className="flex min-h-0 flex-col border-r border-[#eaecf0] bg-[#f9fafb] max-960:max-h-[220px] max-960:border-r-0 max-960:border-b max-960:border-[#eaecf0]">
        <div className="m-2.5 flex h-[34px] items-center gap-2 rounded-[9px] border border-[#eaecf0] bg-white px-2.5 text-[#667085]">
          <Search size={14} aria-hidden="true" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search files…"
            className="w-full border-0 bg-transparent text-12.5 text-[#101828] outline-none placeholder:text-[#98a2b3]"
          />
        </div>

        <div className="min-h-0 flex-1 overflow-auto px-1.5 pb-2.5 pt-1">
          {filteredFiles ? (
            filteredFiles.length === 0 ? (
              <p className="px-2.5 py-4 text-center text-12.5 text-[#98a2b3]">No files match</p>
            ) : (
              filteredFiles.map((file) => (
                <button
                  key={file.id}
                  type="button"
                  className={cn(
                    'flex w-full cursor-pointer items-center gap-[7px] rounded-[7px] border-0 bg-transparent px-2 py-1.5 text-left text-12.5 text-[#344054] hover:bg-[#f2f4f7] hover:text-[#101828]',
                    activeId === file.id && 'bg-[#efe9ff] text-[#5b35d5]',
                  )}
                  onClick={() => openFile(file.id)}
                >
                  <FileCode2 size={13} aria-hidden="true" />
                  <span>{file.name}</span>
                </button>
              ))
            )
          ) : (
            tree.children.map((child) => renderNode(child, 0))
          )}
        </div>

        <button
          type="button"
          className="mx-2.5 mb-3 mt-2 inline-flex h-[34px] cursor-pointer items-center justify-center gap-[7px] rounded-[9px] border border-[#eaecf0] bg-white text-12.5 font-650 text-[#344054] hover:bg-[#f2f4f7] hover:text-[#101828]"
        >
          <Download size={14} aria-hidden="true" />
          Download codebase
        </button>
      </aside>

      <div className="flex min-h-0 min-w-0 flex-col">
        <div
          className="flex gap-0.5 overflow-x-auto border-b border-[#eaecf0] bg-[#f9fafb] px-2"
          role="tablist"
          aria-label="Open files"
        >
          {openTabs.map((id) => {
            const file = files.find((item) => item.id === id)
            if (!file) return null
            return (
              <div
                key={id}
                className={cn(
                  'inline-flex items-center gap-0.5 border-b-2 border-transparent',
                  activeId === id && 'border-b-brand bg-white',
                )}
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeId === id}
                  onClick={() => setActiveId(id)}
                  className={cn(
                    'inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap border-0 bg-transparent py-2.5 pl-2.5 pr-2 text-12.5 font-semibold text-[#667085]',
                    activeId === id && 'text-[#101828]',
                  )}
                >
                  <FileCode2 size={12} aria-hidden="true" />
                  {file.name}
                </button>
                {openTabs.length > 1 ? (
                  <button
                    type="button"
                    className="mr-1.5 h-5 w-5 cursor-pointer rounded-[5px] border-0 bg-transparent text-sm leading-none text-[#98a2b3] hover:bg-[#f2f4f7] hover:text-[#344054]"
                    aria-label={`Close ${file.name}`}
                    onClick={() => closeTab(id)}
                  >
                    ×
                  </button>
                ) : null}
              </div>
            )
          })}
        </div>

        <div className="flex items-center justify-between gap-3 border-b border-[#eaecf0] bg-white px-3 py-2">
          <code className="font-mono text-[12px] text-[#667085]">{activeFile.path}</code>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={copyFile}
              className="inline-flex h-7 cursor-pointer items-center gap-[5px] rounded-[7px] border border-[#eaecf0] bg-white px-[9px] text-[12px] font-650 text-[#344054] hover:bg-[#f2f4f7] hover:text-[#101828]"
            >
              {copied ? <Check size={13} /> : <Copy size={13} />}
              {copied ? 'Copied' : 'Copy'}
            </button>
            <button
              type="button"
              className="inline-flex h-7 cursor-pointer items-center gap-[5px] rounded-[7px] border border-[#eaecf0] bg-white px-[9px] text-[12px] font-650 text-[#344054] hover:bg-[#f2f4f7] hover:text-[#101828]"
            >
              <Download size={13} />
              Download
            </button>
          </div>
        </div>

        <div
          className="grid min-h-0 flex-1 grid-cols-[auto_minmax(0,1fr)] overflow-auto bg-white"
          role="region"
          aria-label={activeFile.name}
        >
          <div
            className="flex flex-col bg-[#fcfcfd] py-4 pl-3 pr-0 text-right font-mono text-12.5 leading-[1.65] text-[#98a2b3] select-none border-r border-[#f2f4f7]"
            aria-hidden="true"
          >
            {lines.map((_, index) => (
              <span key={index} className="min-w-[2.5ch] pl-2 pr-3">
                {index + 1}
              </span>
            ))}
          </div>
          <pre className="m-0 overflow-visible whitespace-pre px-[18px] py-4 font-mono text-12.5 leading-[1.65] text-[#101828]">
            <code className="font-[inherit]">{activeFile.content}</code>
          </pre>
        </div>
      </div>
    </div>
  )
}

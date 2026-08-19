import { useMemo, useState } from 'react'
import { Check, Link2, Search, Unplug } from 'lucide-react'
import { MOCK_CONNECTORS } from '@/features/connectors/constants/connectors'
import { useConnectors } from '@/features/connectors/hooks/useConnectors'
import type { Connector } from '@/features/connectors/types'

const CATEGORY_ORDER: Connector['category'][] = [
  'payments',
  'auth',
  'data',
  'comms',
  'ai',
  'devtools',
]

const CATEGORY_LABEL: Record<Connector['category'], string> = {
  payments: 'Payments',
  auth: 'Authentication',
  data: 'Data & storage',
  comms: 'Communication',
  ai: 'AI models',
  devtools: 'Developer tools',
}

const sectionClass = '[&+&]:mt-7'
const sectionHead =
  'mb-2.5 flex items-baseline justify-between gap-3 [&_h2]:text-[13px] [&_h2]:font-bold [&_h2]:uppercase [&_h2]:tracking-[0.02em] [&_h2]:text-muted [&_span]:text-[12.5px] [&_span]:font-650 [&_span]:text-muted'
const tableClass =
  'm-0 list-none overflow-hidden rounded-[14px] border border-line bg-white p-0'
const rowClass =
  "grid grid-cols-[40px_minmax(0,1fr)_auto_auto] items-center gap-[14px] border-b border-line px-4 py-[14px] last:border-b-0 hover:bg-[rgba(248,250,252,0.85)] max-960:grid-cols-[40px_minmax(0,1fr)] max-960:[grid-template-areas:'mark_copy'_'badge_btn']"
const markClass =
  'inline-flex size-10 items-center justify-center rounded-[10px] text-xs font-extrabold tracking-[-0.02em] text-white max-960:[grid-area:mark]'
const copyClass =
  'min-w-0 max-960:[grid-area:copy] [&_strong]:inline-flex [&_strong]:items-center [&_strong]:gap-2 [&_strong]:text-[14.5px] [&_strong]:tracking-[-0.01em] [&_strong]:text-ink [&_strong_em]:rounded-full [&_strong_em]:bg-lavender [&_strong_em]:px-[7px] [&_strong_em]:py-0.5 [&_strong_em]:text-[11px] [&_strong_em]:font-bold [&_strong_em]:not-italic [&_strong_em]:text-brand [&_p]:mt-[3px] [&_p]:text-[13px] [&_p]:leading-[1.4] [&_p]:text-muted'
const badgeClass =
  'whitespace-nowrap text-xs font-650 text-muted max-960:[grid-area:badge] max-960:ml-[54px]'
const btnClass =
  'inline-flex h-[34px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-[9px] border-0 bg-ink px-3 font-[inherit] text-[12.5px] font-650 text-white hover:opacity-90 max-960:[grid-area:btn] max-960:justify-self-end'
const quietBtnClass =
  'inline-flex h-[34px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-[9px] border border-line bg-transparent px-3 font-[inherit] text-[12.5px] font-650 text-body hover:border-[#fda29b] hover:bg-[#fef3f2] hover:text-[#b42318] hover:opacity-100 max-960:[grid-area:btn] max-960:justify-self-end'

export function ConnectorsPage() {
  const [query, setQuery] = useState('')
  const { connectedCount, isConnected, toggleConnector } = useConnectors()

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return MOCK_CONNECTORS
    return MOCK_CONNECTORS.filter(
      (connector) =>
        connector.name.toLowerCase().includes(q) ||
        connector.description.toLowerCase().includes(q) ||
        connector.category.toLowerCase().includes(q),
    )
  }, [query])

  const connected = useMemo(
    () => filtered.filter((item) => isConnected(item.id)),
    [filtered, isConnected],
  )

  const available = useMemo(
    () => filtered.filter((item) => !isConnected(item.id)),
    [filtered, isConnected],
  )

  const groupedAvailable = useMemo(() => {
    return CATEGORY_ORDER.map((category) => ({
      category,
      label: CATEGORY_LABEL[category],
      items: available.filter((item) => item.category === category),
    })).filter((group) => group.items.length > 0)
  }, [available])

  return (
    <div className="mx-auto max-w-[820px] px-7 pb-[72px] pt-9 max-960:px-4 max-960:pb-14 max-960:pt-7">
      <header className="mb-8 flex items-start justify-between gap-5 max-960:flex-col">
        <div>
          <h1 className="text-[clamp(28px,3.5vw,34px)] tracking-[-0.03em] text-ink">
            Connectors
          </h1>
          <p className="mt-2 max-w-[42ch] text-[14.5px] leading-[1.5] text-body">
            Link third-party tools to Flokana. Connected services are available
            across your projects.
          </p>
        </div>
        <label className="inline-flex h-10 w-[min(100%,220px)] shrink-0 items-center gap-2 rounded-[10px] border border-line bg-white px-3 text-muted focus-within:border-[rgba(109,75,240,0.35)] focus-within:shadow-[0_0_0_3px_var(--lavender-glow)] max-960:w-full">
          <Search size={15} aria-hidden="true" />
          <span className="sr-only">Search connectors</span>
          <input
            className="w-full border-0 bg-transparent font-[inherit] text-[13.5px] text-ink outline-none"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search…"
          />
        </label>
      </header>

      {connected.length > 0 ? (
        <section className={sectionClass}>
          <div className={sectionHead}>
            <h2>Connected</h2>
            <span>{connectedCount}</span>
          </div>
          <ul className={tableClass}>
            {connected.map((connector) => (
              <li key={connector.id} className={rowClass}>
                <span
                  className={markClass}
                  style={{ background: connector.accent }}
                  aria-hidden="true"
                >
                  {connector.mark}
                </span>
                <div className={copyClass}>
                  <strong>{connector.name}</strong>
                  <p>{connector.description}</p>
                </div>
                <span className={`${badgeClass} inline-flex items-center gap-[5px] text-[#067647]`}>
                  <Check size={12} aria-hidden="true" />
                  Connected
                </span>
                <button
                  type="button"
                  className={quietBtnClass}
                  onClick={() => toggleConnector(connector.id)}
                >
                  <Unplug size={14} aria-hidden="true" />
                  Disconnect
                </button>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {groupedAvailable.length > 0 ? (
        groupedAvailable.map((group) => (
          <section key={group.category} className={sectionClass}>
            <div className={sectionHead}>
              <h2>{group.label}</h2>
              <span>{group.items.length}</span>
            </div>
            <ul className={tableClass}>
              {group.items.map((connector) => (
                <li key={connector.id} className={rowClass}>
                  <span
                    className={markClass}
                    style={{ background: connector.accent }}
                    aria-hidden="true"
                  >
                    {connector.mark}
                  </span>
                  <div className={copyClass}>
                    <strong>
                      {connector.name}
                      {connector.popular ? <em>Popular</em> : null}
                    </strong>
                    <p>{connector.description}</p>
                  </div>
                  <span className={badgeClass}>Available</span>
                  <button
                    type="button"
                    className={btnClass}
                    onClick={() => toggleConnector(connector.id)}
                  >
                    <Link2 size={14} aria-hidden="true" />
                    Connect
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))
      ) : filtered.length === 0 ? (
        <div className="mt-3 rounded-[14px] border border-dashed border-line px-[18px] py-7 text-center text-[13.5px] text-muted">
          <h3 className="text-[15px] text-ink">No connectors found</h3>
          <p className="mt-1.5">Try a different search term.</p>
        </div>
      ) : connected.length > 0 ? (
        <p className="mt-3 rounded-[14px] border border-dashed border-line px-[18px] py-7 text-center text-[13.5px] text-muted">
          Everything matching your search is already connected.
        </p>
      ) : null}
    </div>
  )
}

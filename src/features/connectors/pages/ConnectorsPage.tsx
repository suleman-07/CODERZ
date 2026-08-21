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
    <div className="connectors-page">
      <header className="connectors-page__header">
        <div>
          <h1>Connectors</h1>
          <p>
            Link third-party tools to Flokana. Connected services are available
            across your projects.
          </p>
        </div>
        <label className="connectors-page__search">
          <Search size={15} aria-hidden="true" />
          <span className="sr-only">Search connectors</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search…"
          />
        </label>
      </header>

      {connected.length > 0 ? (
        <section className="connectors-section">
          <div className="connectors-section__head">
            <h2>Connected</h2>
            <span>{connectedCount}</span>
          </div>
          <ul className="connectors-table">
            {connected.map((connector) => (
              <li key={connector.id} className="connectors-table__row">
                <span
                  className="connectors-table__mark"
                  style={{ background: connector.accent }}
                  aria-hidden="true"
                >
                  {connector.mark}
                </span>
                <div className="connectors-table__copy">
                  <strong>{connector.name}</strong>
                  <p>{connector.description}</p>
                </div>
                <span className="connectors-table__badge is-on">
                  <Check size={12} aria-hidden="true" />
                  Connected
                </span>
                <button
                  type="button"
                  className="connectors-table__btn is-quiet"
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
          <section key={group.category} className="connectors-section">
            <div className="connectors-section__head">
              <h2>{group.label}</h2>
              <span>{group.items.length}</span>
            </div>
            <ul className="connectors-table">
              {group.items.map((connector) => (
                <li key={connector.id} className="connectors-table__row">
                  <span
                    className="connectors-table__mark"
                    style={{ background: connector.accent }}
                    aria-hidden="true"
                  >
                    {connector.mark}
                  </span>
                  <div className="connectors-table__copy">
                    <strong>
                      {connector.name}
                      {connector.popular ? <em>Popular</em> : null}
                    </strong>
                    <p>{connector.description}</p>
                  </div>
                  <span className="connectors-table__badge">Available</span>
                  <button
                    type="button"
                    className="connectors-table__btn"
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
        <div className="connectors-page__empty">
          <h3>No connectors found</h3>
          <p>Try a different search term.</p>
        </div>
      ) : connected.length > 0 ? (
        <p className="connectors-page__done">
          Everything matching your search is already connected.
        </p>
      ) : null}
    </div>
  )
}

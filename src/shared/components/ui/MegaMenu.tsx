import { ChevronDown } from 'lucide-react'
import { useCallback, useEffect, useId, useRef, useState } from 'react'
import type { MegaMenuConfig, MegaMenuRow } from '@/shared/types/megaMenu'
import { cn } from '@/shared/lib/cn'
import { MegaMenuItemRow, MegaMenuPromoCard } from './MegaMenuItemRow'

const CLOSE_DELAY_MS = 160
const MEGA_MENU_OPEN_EVENT = 'flokana:mega-menu-open'

interface MegaMenuProps {
  label: string
  /** Preferred rich config with optional promo + footer. */
  config?: MegaMenuConfig
  /** @deprecated Prefer `config.rows`. */
  columns?: MegaMenuRow[]
  onItemSelect?: () => void
}

function resolveConfig(
  config: MegaMenuConfig | undefined,
  columns: MegaMenuRow[] | undefined,
): MegaMenuConfig {
  if (config) return config
  return { rows: columns ?? [] }
}

export function MegaMenu({
  label,
  config,
  columns,
  onItemSelect,
}: MegaMenuProps) {
  const menu = resolveConfig(config, columns)
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const menuId = useId()
  const hasPromo = Boolean(menu.promo)
  const hasFooter = Boolean(menu.footerLinks?.length)

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
  }

  const openMenu = () => {
    clearCloseTimer()
    window.dispatchEvent(
      new CustomEvent(MEGA_MENU_OPEN_EVENT, { detail: { menuId } }),
    )
    setOpen(true)
  }

  const closeMenu = useCallback(() => {
    clearCloseTimer()
    closeTimerRef.current = setTimeout(() => setOpen(false), CLOSE_DELAY_MS)
  }, [])

  const handleItemSelect = () => {
    setOpen(false)
    onItemSelect?.()
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    const onSiblingOpen = (e: Event) => {
      const detail = (e as CustomEvent<{ menuId: string }>).detail
      if (detail?.menuId !== menuId) {
        clearCloseTimer()
        setOpen(false)
      }
    }
    const onPointerDown = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) {
        clearCloseTimer()
        setOpen(false)
      }
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onPointerDown)
    window.addEventListener(MEGA_MENU_OPEN_EVENT, onSiblingOpen)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onPointerDown)
      window.removeEventListener(MEGA_MENU_OPEN_EVENT, onSiblingOpen)
    }
  }, [menuId])

  useEffect(() => () => clearCloseTimer(), [])

  return (
    <div
      ref={containerRef}
      className={cn('mega-menu', open && 'is-open')}
      onMouseEnter={openMenu}
      onMouseLeave={closeMenu}
    >
      <button
        type="button"
        className={cn('nav-link mega-menu-trigger', open && 'is-open')}
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls={menuId}
        onFocus={openMenu}
        onClick={() => {
          const canHover =
            typeof window !== 'undefined' &&
            window.matchMedia('(hover: hover) and (pointer: fine)').matches
          setOpen((prev) => (canHover ? true : !prev))
        }}
        onBlur={(e) => {
          if (!containerRef.current?.contains(e.relatedTarget as Node)) {
            closeMenu()
          }
        }}
      >
        {label}
        <ChevronDown
          className="mega-menu-chevron"
          size={14}
          strokeWidth={2.25}
          aria-hidden
        />
      </button>

      <div className="mega-menu-bridge" aria-hidden />

      <div
        id={menuId}
        role="menu"
        aria-label={label}
        aria-hidden={!open}
        inert={!open ? true : undefined}
        onMouseEnter={openMenu}
        onMouseLeave={closeMenu}
        className={cn(
          'mega-menu-dropdown mega-menu-dropdown--desktop',
          hasPromo && 'mega-menu-dropdown--with-promo',
          open ? 'is-open' : 'is-closed',
        )}
      >
        <div className={cn('mega-menu-panel', hasPromo && 'has-promo')}>
          <div className="mega-menu-main">
            <div
              className={cn(
                'mega-menu-columns',
                menu.rows.length >= 3 && 'mega-menu-columns--3',
              )}
            >
              {menu.rows.map((row) => (
                <section key={row.title} className="mega-menu-row">
                  <p className="mega-menu-row-title">{row.title}</p>
                  <ul className="mega-menu-list">
                    {row.items.map((item) => (
                      <li key={item.title}>
                        <MegaMenuItemRow
                          {...item}
                          onSelect={handleItemSelect}
                        />
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>

            {hasFooter ? (
              <div className="mega-menu-footer">
                {menu.footerLinks!.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="mega-menu-footer__link"
                    onClick={handleItemSelect}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          {menu.promo ? (
            <MegaMenuPromoCard {...menu.promo} onSelect={handleItemSelect} />
          ) : null}
        </div>
      </div>
    </div>
  )
}

interface MegaMenuMobileListProps {
  label: string
  config?: MegaMenuConfig
  columns?: MegaMenuRow[]
  onItemSelect?: () => void
}

export function MegaMenuMobileList({
  label,
  config,
  columns,
  onItemSelect,
}: MegaMenuMobileListProps) {
  const menu = resolveConfig(config, columns)
  const [expanded, setExpanded] = useState(false)

  const handleItemSelect = () => {
    setExpanded(false)
    onItemSelect?.()
  }

  return (
    <div className={cn('mega-menu-mobile', expanded && 'is-open')}>
      <button
        type="button"
        className={cn(
          'nav-link mega-menu-mobile-trigger',
          expanded && 'is-open',
        )}
        aria-expanded={expanded}
        onClick={() => setExpanded((prev) => !prev)}
      >
        <span>{label}</span>
        <ChevronDown
          className="mega-menu-chevron"
          size={15}
          strokeWidth={2.25}
          aria-hidden
        />
      </button>

      {expanded ? (
        <div className="mega-menu-mobile-panel">
          {menu.rows.map((row) => (
            <section key={row.title} className="mega-menu-row">
              <p className="mega-menu-row-title">{row.title}</p>
              <ul className="mega-menu-list" role="menu">
                {row.items.map((item) => (
                  <li key={item.title}>
                    <MegaMenuItemRow {...item} onSelect={handleItemSelect} />
                  </li>
                ))}
              </ul>
            </section>
          ))}

          {menu.promo ? (
            <MegaMenuPromoCard
              {...menu.promo}
              onSelect={handleItemSelect}
              className="mega-menu-promo--mobile"
            />
          ) : null}

          {menu.footerLinks?.length ? (
            <div className="mega-menu-footer mega-menu-footer--mobile">
              {menu.footerLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="mega-menu-footer__link"
                  onClick={handleItemSelect}
                >
                  {link.label}
                </a>
              ))}
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}

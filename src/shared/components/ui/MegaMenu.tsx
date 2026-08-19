import { ChevronDown } from 'lucide-react'
import { useCallback, useEffect, useId, useRef, useState } from 'react'
import type { MegaMenuConfig, MegaMenuRow } from '@/shared/types/megaMenu'
import { cn } from '@/shared/lib/cn'
import { navLink, navLinkMobile, navLinkOpen } from '@/shared/lib/tw'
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

const footerLink =
  'text-[13px] font-semibold text-brand transition-colors duration-150 hover:text-brand-dark'

const rowTitle =
  'mx-2.5 mb-2 text-[11px] font-bold tracking-[0.08em] text-faint uppercase'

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
      className="relative"
      onMouseEnter={openMenu}
      onMouseLeave={closeMenu}
    >
      <button
        type="button"
        className={cn(
          navLink,
          'inline-flex items-center gap-1',
          open && navLinkOpen,
        )}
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
          className={cn(
            'text-muted transition-[transform_0.2s_ease,color_0.18s_ease]',
            open && 'rotate-180 text-brand',
          )}
          size={14}
          strokeWidth={2.25}
          aria-hidden
        />
      </button>

      <div
        className="absolute top-full right-0 left-0 block h-4 max-960:!hidden"
        aria-hidden
      />

      <div
        id={menuId}
        role="menu"
        aria-label={label}
        aria-hidden={!open}
        inert={!open ? true : undefined}
        onMouseEnter={openMenu}
        onMouseLeave={closeMenu}
        className={cn(
          'absolute top-[calc(100%+14px)] left-1/2 z-50 overflow-hidden rounded-[18px] border border-[rgba(234,236,240,0.95)] bg-white shadow-mega transition-[opacity_0.18s_ease,transform_0.18s_cubic-bezier(0.22,1,0.36,1),visibility_0.18s] max-960:!hidden',
          hasPromo
            ? 'w-[min(860px,calc(100vw-2rem))] max-1100:w-[min(720px,calc(100vw-2rem))]'
            : 'w-[min(680px,calc(100vw-2rem))]',
          open
            ? 'visible -translate-x-1/2 translate-y-0 scale-100 opacity-100 pointer-events-auto'
            : 'invisible -translate-x-1/2 -translate-y-2 scale-[0.985] opacity-0 pointer-events-none',
        )}
      >
        <div
          className={cn(
            'grid bg-white',
            hasPromo
              ? 'grid-cols-[minmax(0,1fr)_240px] max-1100:grid-cols-1'
              : 'grid-cols-1',
          )}
        >
          <div className="flex min-w-0 flex-col gap-[14px] px-4 pt-[18px] pb-[14px]">
            <div
              className={cn(
                'grid gap-y-2 gap-x-5',
                menu.rows.length >= 3
                  ? 'grid-cols-3 max-1100:grid-cols-2'
                  : 'grid-cols-2',
              )}
            >
              {menu.rows.map((row) => (
                <section key={row.title} className="min-w-0">
                  <p className={rowTitle}>{row.title}</p>
                  <ul className="m-0 flex list-none flex-col gap-0.5 p-0">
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
              <div className="mt-0.5 flex flex-wrap items-center gap-y-1.5 gap-x-[18px] border-t border-line px-2.5 pt-3 pb-0.5">
                {menu.footerLinks!.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className={footerLink}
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
    <div>
      <button
        type="button"
        className={cn(
          navLink,
          navLinkMobile,
          'font-[inherit]',
          expanded && navLinkOpen,
        )}
        aria-expanded={expanded}
        onClick={() => setExpanded((prev) => !prev)}
      >
        <span>{label}</span>
        <ChevronDown
          className={cn(
            'text-muted transition-[transform_0.2s_ease,color_0.18s_ease]',
            expanded && 'rotate-180 text-brand',
          )}
          size={15}
          strokeWidth={2.25}
          aria-hidden
        />
      </button>

      {expanded ? (
        <div className="mx-1.5 mb-2 mt-0 flex flex-col gap-4 rounded-[12px] border border-line bg-white px-2 pt-1.5 pb-3 [&_a>svg]:hidden">
          {menu.rows.map((row) => (
            <section key={row.title} className="min-w-0">
              <p className={rowTitle}>{row.title}</p>
              <ul className="m-0 flex list-none flex-col gap-0.5 p-0" role="menu">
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
              className="mx-0 mt-1 mb-0 min-h-0"
            />
          ) : null}

          {menu.footerLinks?.length ? (
            <div className="mt-0 flex flex-col flex-wrap items-start gap-2.5 border-t border-line px-2.5 pt-3 pb-0.5">
              {menu.footerLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={footerLink}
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

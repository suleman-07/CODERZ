import { Outlet } from 'react-router-dom'

/**
 * Layout shell for public marketing pages.
 * Preserves the existing landing-page page wrapper.
 */
export function MarketingLayout() {
  return (
    <div className="w-full overflow-x-clip bg-canvas" id="top">
      <Outlet />
    </div>
  )
}

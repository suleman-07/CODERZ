import { Outlet } from 'react-router-dom'

/**
 * Layout shell for public marketing pages.
 * Preserves the existing landing-page page wrapper.
 */
export function MarketingLayout() {
  return (
    <div className="page" id="top">
      <Outlet />
    </div>
  )
}

import { ToolBrandLogo } from '@/features/marketing/components/cards/ToolBrandLogo'
import { LOGO_STRIP_EYEBROW, TOOL_BRANDS } from '@/features/marketing/constants/toolBrands'

export function LogoStrip() {
  return (
    <section className="logo-strip" aria-label="Integrations and tools">
      <p className="logo-strip__eyebrow">{LOGO_STRIP_EYEBROW}</p>

      <ul className="logo-strip__row">
        {TOOL_BRANDS.map((brand) => (
          <li key={brand.id}>
            <ToolBrandLogo {...brand} />
          </li>
        ))}
      </ul>
    </section>
  )
}

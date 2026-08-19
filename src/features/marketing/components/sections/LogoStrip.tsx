import { ToolBrandLogo } from '@/features/marketing/components/cards/ToolBrandLogo'
import { LOGO_STRIP_EYEBROW, TOOL_BRANDS } from '@/features/marketing/constants/toolBrands'

export function LogoStrip() {
  return (
    <section
      className="relative z-[2] px-8 py-section-y max-960:px-6 max-560:px-4"
      aria-label="Integrations and tools"
    >
      <p className="mx-auto mb-8 text-center text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">
        {LOGO_STRIP_EYEBROW}
      </p>

      <ul className="mx-auto my-0 flex max-w-container list-none flex-wrap items-center justify-center gap-y-6 gap-x-[55px] p-0 max-560:gap-y-5 max-560:gap-x-8">
        {TOOL_BRANDS.map((brand) => (
          <li key={brand.id} className="flex items-center justify-center px-2">
            <ToolBrandLogo {...brand} />
          </li>
        ))}
      </ul>
    </section>
  )
}

interface UseCaseLogoProps {
  logoLabel: string
  logoColor: string
  logoStyle?: 'circle' | 'text'
}

export function UseCaseLogo({ logoLabel, logoColor, logoStyle }: UseCaseLogoProps) {
  if (logoStyle === 'text') {
    return (
      <div className="flex items-center gap-2 text-[13px] font-semibold text-ink">
        logo <i style={{ background: logoColor }} aria-hidden /> ipsum™
      </div>
    )
  }

  return (
    <div className="flex items-center gap-2 text-[13px] font-semibold text-ink">
      <i style={{ background: logoColor }} aria-hidden />
      {logoLabel}
    </div>
  )
}

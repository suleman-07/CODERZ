interface UseCaseLogoProps {
  logoLabel: string
  logoColor: string
  logoStyle?: 'circle' | 'text'
}

export function UseCaseLogo({ logoLabel, logoColor, logoStyle }: UseCaseLogoProps) {
  if (logoStyle === 'text') {
    return (
      <div className="uc-logo">
        logo <i style={{ background: logoColor }} aria-hidden /> ipsum™
      </div>
    )
  }

  return (
    <div className="uc-logo">
      <i style={{ background: logoColor }} aria-hidden />
      {logoLabel}
    </div>
  )
}

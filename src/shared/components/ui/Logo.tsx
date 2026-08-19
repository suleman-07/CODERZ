import { cn } from '@/shared/lib/cn'
import { logo, logoMark } from '@/shared/lib/tw'

interface LogoProps {
  className?: string
  href?: string
}

export function Logo({ className, href = '#' }: LogoProps) {
  return (
    <a className={cn(logo, className)} href={href}>
      <span className={logoMark}>⁂</span>
      FLOKANA
    </a>
  )
}

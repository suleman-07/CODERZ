import { cn } from '@/shared/lib/cn'

interface LogoProps {
  className?: string
  href?: string
}

export function Logo({ className, href = '#' }: LogoProps) {
  return (
    <a className={cn('logo', className)} href={href}>
      <span className="logo-mark">⁂</span>
      FLOKANA
    </a>
  )
}

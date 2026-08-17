import type { ReactNode } from 'react'
import { cn } from '@/shared/lib/cn'

interface CardProps {
  children: ReactNode
  className?: string
  variant?: 'feature' | 'usecase'
  featured?: boolean
}

export function Card({
  children,
  className,
  variant = 'feature',
  featured = false,
}: CardProps) {
  return (
    <div
      className={cn(
        variant === 'feature' ? 'fcard' : 'uc-card',
        featured && 'center',
        className,
      )}
    >
      {children}
    </div>
  )
}

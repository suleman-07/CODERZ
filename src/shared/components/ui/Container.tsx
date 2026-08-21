import type { ReactNode } from 'react'
import { cn } from '@/shared/lib/cn'

interface ContainerProps {
  children: ReactNode
  className?: string
  wide?: boolean
}

export function Container({ children, className, wide = false }: ContainerProps) {
  return (
    <div
      className={cn('container', className)}
      style={wide ? { maxWidth: '1176px' } : undefined}
    >
      {children}
    </div>
  )
}

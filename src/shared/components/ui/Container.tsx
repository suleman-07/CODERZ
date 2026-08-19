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
      className={cn(
        'mx-auto w-full px-8 max-w-container max-960:px-6 max-560:px-4',
        wide && 'max-w-container-wide',
        className,
      )}
    >
      {children}
    </div>
  )
}

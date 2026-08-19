import type { ReactNode } from 'react'
import { cn } from '@/shared/lib/cn'

interface EyebrowProps {
  children: ReactNode
  className?: string
  centered?: boolean
}

export function Eyebrow({ children, className, centered = false }: EyebrowProps) {
  return (
    <div
      className={cn(
        'mb-[14px] text-[13px] font-semibold text-brand',
        centered && 'text-center',
        className,
      )}
    >
      {children}
    </div>
  )
}

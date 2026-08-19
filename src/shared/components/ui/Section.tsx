import type { ReactNode } from 'react'
import { cn } from '@/shared/lib/cn'

interface SectionProps {
  children: ReactNode
  id?: string
  className?: string
  gridBg?: boolean
}

export function Section({ children, id, className, gridBg = false }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        'py-section-y',
        gridBg && 'relative bg-[#fafbfd] bg-page-grid bg-size-page-grid',
        className,
      )}
    >
      {children}
    </section>
  )
}

import type { ReactNode } from 'react'
import { cn } from '@/shared/lib/cn'

interface BadgeProps {
  children: ReactNode
  className?: string
}

export function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'mb-[22px] inline-block rounded-full border border-[#f2c7e4] bg-white px-[14px] py-1.5 text-[12.5px] font-semibold text-pink max-380:text-[10px]',
        className,
      )}
    >
      {children}
    </span>
  )
}

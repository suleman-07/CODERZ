import type { ReactNode } from 'react'
import { cn } from '@/shared/lib/cn'

interface CardProps {
  children: ReactNode
  className?: string
  variant?: 'feature' | 'usecase'
  featured?: boolean
}

const featureCard =
  'relative overflow-hidden bg-white border border-[rgba(234,236,240,0.9)] rounded-[20px] pt-7 px-6 pb-[26px] shadow-card transition-[transform_0.2s,box-shadow_0.2s] hover:-translate-y-0.5 hover:shadow-card-hover max-560:p-[22px_20px]'

const useCaseCard =
  'group relative flex h-full flex-col overflow-hidden rounded-[14px] border border-line bg-white p-6 shadow-none transition-[transform_0.25s_ease,border-color_0.2s] hover:border-[#d8ccfb] max-380:p-[20px_18px]'

const useCaseFeatured =
  'z-[2] scale-[1.06] hover:scale-[1.06] max-960:scale-100 max-960:hover:scale-100'

export function Card({
  children,
  className,
  variant = 'feature',
  featured = false,
}: CardProps) {
  return (
    <div
      className={cn(
        variant === 'feature' ? featureCard : useCaseCard,
        variant === 'usecase' && featured && useCaseFeatured,
        className,
      )}
    >
      {children}
    </div>
  )
}

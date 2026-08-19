import type { ReactNode } from 'react'
import { cn } from '@/shared/lib/cn'

type HeadingLevel = 'h1' | 'h2' | 'h3'
type HeadingSize = 'hero' | 'section' | 'card'

interface HeadingProps {
  as?: HeadingLevel
  size?: HeadingSize
  children: ReactNode
  className?: string
}

const sizeClasses: Record<HeadingSize, string> = {
  hero: 'text-[clamp(34px,5vw,54px)] font-semibold leading-[1.15] tracking-[-0.02em] max-640:text-[clamp(30px,8vw,40px)]',
  section:
    'text-[clamp(26px,3.4vw,36px)] font-semibold tracking-[-0.02em] leading-[1.25] max-640:text-[clamp(22px,5.5vw,28px)]',
  card: 'text-[15.5px] font-semibold leading-[1.45]',
}

export function Heading({
  as: Tag = 'h2',
  size = 'section',
  children,
  className,
}: HeadingProps) {
  return <Tag className={cn(sizeClasses[size], className)}>{children}</Tag>
}

import type { ReactNode } from 'react'
import { cn } from '@/shared/lib/cn'

type TextVariant = 'body' | 'muted' | 'sub' | 'lead'

interface TextProps {
  children: ReactNode
  variant?: TextVariant
  className?: string
  as?: 'p' | 'span' | 'div'
}

const variantClasses: Record<TextVariant, string> = {
  body: 'text-[16px] text-body',
  muted: 'text-[13.5px] text-muted',
  sub: 'mt-2.5 text-[13.5px] text-muted',
  lead: 'mt-[18px] max-w-[720px] text-[13.5px] leading-[1.7] text-body',
}

export function Text({
  children,
  variant = 'body',
  className,
  as: Tag = 'p',
}: TextProps) {
  return <Tag className={cn(variantClasses[variant], className)}>{children}</Tag>
}

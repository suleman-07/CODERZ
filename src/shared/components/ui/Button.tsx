import type { ButtonHTMLAttributes, MouseEventHandler, ReactNode } from 'react'
import { cn } from '@/shared/lib/cn'

type ButtonVariant = 'primary' | 'light' | 'default'

interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onClick'> {
  variant?: ButtonVariant
  children: ReactNode
  asChild?: boolean
  href?: string
  onClick?: MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'btn btn-primary',
  light: 'btn btn-light',
  default: 'btn',
}

export function Button({
  variant = 'primary',
  className,
  children,
  href,
  onClick,
  ...props
}: ButtonProps) {
  if (href) {
    return (
      <a
        href={href}
        className={cn(variantClasses[variant], className)}
        onClick={onClick}
      >
        {children}
      </a>
    )
  }

  return (
    <button
      type="button"
      className={cn(variantClasses[variant], className)}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  )
}

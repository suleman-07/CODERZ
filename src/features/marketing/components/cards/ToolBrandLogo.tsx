import { ToolBrandIcon } from '@/features/marketing/components/icons/ToolBrandIcons'
import type { ToolBrand } from '@/features/marketing/constants/toolBrands'
import { cn } from '@/shared/lib/cn'

interface ToolBrandLogoProps extends ToolBrand {
  className?: string
}

export function ToolBrandLogo({ id, name, href, color, className }: ToolBrandLogoProps) {
  return (
    <a
      href={href}
      className={cn('tool-brand', className)}
      target="_blank"
      rel="noopener noreferrer"
    >
      <ToolBrandIcon brandId={id} color={color} className="tool-brand__icon" />
      <span className="tool-brand__name">{name}</span>
    </a>
  )
}

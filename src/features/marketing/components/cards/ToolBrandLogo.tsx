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
      className={cn(
        'group inline-flex shrink-0 flex-col items-center justify-center gap-2 opacity-[0.82] transition-[opacity_0.2s,transform_0.2s] hover:scale-[1.04] hover:opacity-100 focus-visible:scale-[1.04] focus-visible:rounded-lg focus-visible:opacity-100 focus-visible:shadow-[0_0_0_2px_rgba(109,75,240,0.35)] focus-visible:outline-none',
        className,
      )}
      target="_blank"
      rel="noopener noreferrer"
    >
      <ToolBrandIcon
        brandId={id}
        color={color}
        className="block h-7 w-auto shrink-0"
      />
      <span className="text-[11px] leading-none font-medium tracking-[0.01em] text-muted transition-colors duration-200 group-hover:text-body group-focus-visible:text-body">
        {name}
      </span>
    </a>
  )
}

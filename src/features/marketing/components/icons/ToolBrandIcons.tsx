import type { SVGProps } from 'react'
import type { IconType } from 'react-icons'
import {
  SiDropbox,
  SiFramer,
  SiGithub,
  SiLinear,
  SiNotion,
  SiStripe,
  SiVercel,
} from 'react-icons/si'
import type { ToolBrandId } from '@/features/marketing/constants/toolBrands'

type SvgProps = SVGProps<SVGSVGElement>

function FigmaColorIcon({ className, ...props }: SvgProps) {
  return (
    <svg
      viewBox="0 0 38 57"
      fill="none"
      className={className}
      aria-hidden
      {...props}
    >
      <path
        d="M19 28.5c0-5.247 4.253-9.5 9.5-9.5S38 23.253 38 28.5 33.747 38 28.5 38H19V28.5z"
        fill="#1ABCFE"
      />
      <path
        d="M0 47.5C0 42.253 4.253 38 9.5 38H19v9.5c0 5.247-4.253 9.5-9.5 9.5S0 52.747 0 47.5z"
        fill="#0ACF83"
      />
      <path
        d="M0 9.5C0 14.747 4.253 19 9.5 19H19V0H9.5C4.253 0 0 4.253 0 9.5z"
        fill="#F24E1E"
      />
      <path
        d="M0 28.5c0 5.247 4.253 9.5 9.5 9.5H19V19H9.5C4.253 19 0 23.253 0 28.5z"
        fill="#A259FF"
      />
      <path
        d="M19 0v19h9.5c5.247 0 9.5-4.253 9.5-9.5S33.747 0 28.5 0H19z"
        fill="#FF7262"
      />
    </svg>
  )
}

// function SlackColorIcon({ className, ...props }: SvgProps) {
//   return (
//     <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden {...props}>
//       <path
//         d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313z"
//         fill="#E01E5A"
//       />
//       <path
//         d="M8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zM8.834 6.313a2.527 2.527 0 0 1 2.521 2.521 2.527 2.527 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312z"
//         fill="#36C5F0"
//       />
//       <path
//         d="M18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.52V8.834zM17.688 8.834a2.527 2.527 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.528 2.528 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312z"
//         fill="#2EB67D"
//       />
//       <path
//         d="M15.165 18.956a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.165 24a2.528 2.528 0 0 1-2.52-2.522v-2.52h2.52zM15.165 17.688a2.527 2.527 0 0 1-2.52-2.523 2.527 2.527 0 0 1 2.52-2.52h6.313A2.528 2.528 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313z"
//         fill="#ECB22E"
//       />
//     </svg>
//   )
// }

const MONO_BRAND_ICONS: Partial<Record<ToolBrandId, IconType>> = {
  github: SiGithub,
  stripe: SiStripe,
  notion: SiNotion,
  vercel: SiVercel,
  linear: SiLinear,
  framer: SiFramer,
  dropbox: SiDropbox,
}

interface ToolBrandIconProps {
  brandId: ToolBrandId
  color: string
  className?: string
}

export function ToolBrandIcon({ brandId, color, className }: ToolBrandIconProps) {
  if (brandId === 'figma') {
    return <FigmaColorIcon className={className} />
  }

  // if (brandId === 'slack') {
  //   return <SlackColorIcon className={className} />
  // }

  const Icon = MONO_BRAND_ICONS[brandId]
  if (!Icon) return null

  return <Icon className={className} style={{ color }} aria-hidden />
}

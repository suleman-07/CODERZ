import type { Feature } from '@/features/marketing/types'

export function FeatureCard({ icon: Icon, title, description }: Feature) {
  return (
    <article className="relative overflow-hidden rounded-[20px] border border-[rgba(234,236,240,0.9)] bg-white pt-7 px-6 pb-[26px] shadow-card transition-[transform_0.2s,box-shadow_0.2s] hover:-translate-y-0.5 hover:shadow-card-hover max-560:p-[22px_20px]">
      <span aria-hidden />
      <span className="relative z-[1] mb-5 flex h-auto w-auto items-center justify-start bg-none text-brand [&>svg]:size-[26px] [&>svg]:fill-none [&>svg]:stroke-current">
        <Icon size={26} strokeWidth={2} aria-hidden />
      </span>
      <h3 className="relative z-[1] mb-2 text-[14.5px] font-semibold text-ink">{title}</h3>
      <p className="relative z-[1] text-[12.5px] leading-[1.55] text-body">{description}</p>
    </article>
  )
}

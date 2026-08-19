import { Button } from '@/shared/components/ui/Button'

export function HeroSection() {
  return (
    <section className="relative z-[2] px-8 pt-section-y pb-0 text-center max-960:px-6 max-960:pt-10 max-560:px-4 max-560:pt-8">
      <span className="mb-[22px] inline-block rounded-full border border-[#f2c7e4] bg-white px-[14px] py-1.5 text-[12.5px] font-semibold text-pink max-380:text-[10px]">
        Next-Gen Automation
      </span>
      <h1 className="mx-auto max-w-[760px] text-[clamp(34px,5vw,54px)] font-semibold leading-[1.15] tracking-[-0.02em] max-640:text-[clamp(30px,8vw,40px)]">
        The only platform powered
        <br />
        by{' '}
        <span className="bg-brand-grad bg-clip-text text-transparent">
          advanced AI
        </span>
      </h1>
      <p className="mt-[18px] text-[16px] text-body">
        Make data-driven decisions with AI insights.
      </p>
      <div className="mt-[26px] flex justify-center gap-3 max-560:flex-col max-560:items-center">
        <Button variant="primary" className="max-640:w-full max-640:max-w-[280px]">
          Request demo
        </Button>
        <Button variant="light" className="max-640:w-full max-640:max-w-[280px]">
          Chat with Us
        </Button>
      </div>
    </section>
  )
}

import { Button } from '@/shared/components/ui/Button'

export function CtaSection() {
  return (
    <div className="pt-section-y pb-0" id="contact">
      <section className="relative mx-0 max-w-none overflow-hidden rounded-none bg-cta-grad px-8 pt-section-y pb-20 text-center text-white max-960:px-6 max-960:pb-16 max-560:px-4 max-560:pb-14">
        <h2 className="relative z-[2] text-[clamp(26px,3.4vw,36px)] font-semibold leading-[1.3] tracking-[-0.02em]">
          Get Ready to get started?
          <br />
          What can be said can be solved.
        </h2>
        <Button
          variant="default"
          className="relative z-[2] mt-8 bg-white text-ink hover:bg-[#f2f4f7]"
        >
          Request Demo
        </Button>
        <div className="relative z-[2] mt-[14px] text-[11.5px] text-white/75">
          *no credit card required
        </div>
        <div className="absolute bottom-[-220px] left-1/2 h-[400px] w-[640px] -translate-x-1/2 max-960:bottom-[-180px] max-960:w-[520px] max-560:bottom-[-160px] max-560:w-full max-560:max-w-[400px]">
          <span className="absolute inset-0 m-auto h-[340px] w-[640px] rounded-full border border-white/25 bg-white/[0.04]" />
          <span className="absolute inset-0 m-auto h-[250px] w-[480px] rounded-full border border-white/25 bg-white/[0.07]" />
          <span className="absolute inset-0 m-auto h-[165px] w-[320px] rounded-full border border-white/25 bg-white/[0.1]" />
        </div>
      </section>
    </div>
  )
}

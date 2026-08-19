import { Outlet } from 'react-router-dom'
import { Logo } from '@/shared/components/ui/Logo'

export function AuthLayout() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-[#fafbfd]">
      <span
        className="pointer-events-none absolute z-0 top-[-180px] left-1/2 h-[520px] w-[900px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(109,75,240,0.16),transparent_65%)]"
        aria-hidden
      />
      <span
        className="pointer-events-none absolute z-0 bottom-[-260px] left-[-160px] h-[560px] w-[640px] bg-[radial-gradient(circle_at_center,rgba(230,75,180,0.13),transparent_65%)]"
        aria-hidden
      />
      <span
        className="pointer-events-none absolute z-0 right-[-140px] bottom-[-220px] h-[540px] w-[600px] bg-[radial-gradient(circle_at_center,rgba(255,95,168,0.12),transparent_65%)]"
        aria-hidden
      />
      <span
        className="pointer-events-none absolute z-0 top-[150px] left-16 h-24 w-[120px] -rotate-[6deg] rounded-[18px] border-[1.5px] border-[rgba(230,75,180,0.55)] max-640:hidden"
        aria-hidden
      />
      <span
        className="pointer-events-none absolute z-0 top-[210px] left-24 h-24 w-[120px] rotate-[5deg] rounded-[18px] border-[1.5px] border-[rgba(109,75,240,0.4)] max-640:hidden"
        aria-hidden
      />
      <span
        className="pointer-events-none absolute z-0 right-[72px] bottom-[140px] h-[130px] w-[100px] rotate-[7deg] rounded-[18px] border-[1.5px] border-[rgba(230,75,180,0.55)] max-640:hidden"
        aria-hidden
      />
      <span
        className="pointer-events-none absolute z-0 right-[130px] bottom-[200px] h-[130px] w-[100px] -rotate-[5deg] rounded-[18px] border-[1.5px] border-[rgba(109,75,240,0.4)] max-640:hidden"
        aria-hidden
      />

      <header className="relative z-[2] flex justify-center px-10 py-6 max-640:px-6 max-640:py-5">
        <Logo href="/" />
      </header>

      <main className="relative z-[2] flex flex-1 items-center justify-center px-6 pb-16 pt-6">
        <Outlet />
      </main>
    </div>
  )
}

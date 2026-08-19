import { cn } from '@/shared/lib/cn'

const SIDEBAR_ITEMS = [
  'Tasks',
  'Integrations',
  'Analytics',
  'Leads',
  'My Automations',
  'My Accounts',
  'Team',
  'Settings',
]

const TOOLS = [
  'Started',
  'Messages',
  'Email',
  'Call',
  'Clipboard',
  'Data Storage',
  'Condition',
  'Delay',
  'Webhook',
  'Code',
]

const node =
  'relative mx-auto mb-2 flex w-[250px] items-center gap-2 rounded-[10px] border border-line bg-white px-3 py-2.5 text-[11px] text-body shadow-[0_1px_3px_rgba(16,24,40,0.06)] max-960:w-[min(100%,280px)] max-560:w-full max-560:px-2.5 max-560:py-2 max-560:text-[10px]'

export function AppPreviewSection() {
  return (
    <div className="relative z-[2] px-8 pt-12 pb-0 max-960:px-6 max-960:pt-8 max-960:pb-14 max-560:px-4 max-560:pt-6 max-560:pb-10">
      <div className="relative mx-auto grid min-h-[440px] max-w-[900px] grid-cols-[180px_1fr_200px] overflow-hidden rounded-2xl border border-line bg-white shadow-preview max-960:min-h-[380px] max-960:grid-cols-1 max-560:min-h-[340px] max-560:rounded-[12px]">
        <div className="border-r border-line px-[14px] py-4 text-[11.5px] text-muted max-960:hidden">
          <div className="mb-4 flex items-center gap-1.5 text-[11px] font-bold tracking-[0.05em] text-ink">
            <span className="grid size-[18px] place-items-center rounded-[5px] bg-brand text-[10px] font-bold text-white">
              ⁂
            </span>
            FLOKANA
          </div>
          {SIDEBAR_ITEMS.map((item) => (
            <div
              key={item}
              className={cn(
                'mb-0.5 flex items-center gap-2 rounded-[6px] px-2 py-[7px]',
                item === 'My Automations' && 'bg-[#f4f1ff] font-semibold text-brand',
              )}
            >
              <span
                className={cn(
                  'size-3 shrink-0 rounded-[4px] bg-[#e4e7ec]',
                  item === 'My Automations' && 'bg-[#d8ccfb]',
                )}
              />
              {item}
            </div>
          ))}
        </div>

        <div className="relative bg-[#fcfcfd] px-5 py-4 max-960:px-4 max-960:pt-[14px] max-960:pb-5">
          <div className="mb-[14px] flex items-center justify-between max-560:flex-wrap max-560:gap-2">
            <span className="text-[12px] font-semibold text-ink">My Automation</span>
            <span className="h-6 w-[180px] rounded-[6px] bg-[#f2f4f7] max-560:h-[22px] max-560:w-full max-560:max-w-[160px]" />
            <button
              type="button"
              className="rounded-full border-none bg-brand px-2.5 py-[5px] text-[10px] font-semibold text-white"
            >
              Run Automation
            </button>
          </div>
          <div className="mx-auto mb-2 w-max rounded-full border border-[#e4dfff] bg-[#f4f3ff] px-3 py-1 text-[10px] font-semibold text-[#7a5af8]">
            ⚡ Starting Point
          </div>
          <div className="mx-auto mb-2 h-[14px] w-0.5 bg-[#d0d5dd]" />
          <div className={node}>
            <span className="grid size-5 shrink-0 place-items-center rounded-[6px] bg-[#7A5AF8] text-[10px] text-white">
              1
            </span>
            <span>
              <b className="font-semibold text-ink">New form response from Google Form</b>
              <br />
              Customer Satisfaction
            </span>
          </div>
          <div className="mx-auto mb-2 h-[14px] w-0.5 bg-[#d0d5dd]" />
          <div className={node}>
            <span className="grid size-5 shrink-0 place-items-center rounded-[6px] bg-[#6D4BF0] text-[10px] text-white">
              2
            </span>
            <span>
              <b className="font-semibold text-ink">Send notif to email</b>
              <br />
              info_customer@company.com
            </span>
          </div>
          <div className="mx-auto mb-2 h-[14px] w-0.5 bg-[#d0d5dd]" />
          <div className={node}>
            <span className="grid size-5 shrink-0 place-items-center rounded-[6px] bg-[#12B76A] text-[10px] text-white">
              3
            </span>
            <span>
              <b className="font-semibold text-ink">Create Google Sheet</b>
              <br />
              customer_satisfaction_2024
            </span>
          </div>
          <div className="mx-auto mb-2 h-[14px] w-0.5 bg-[#d0d5dd]" />
          <div className="mx-auto grid size-[22px] place-items-center rounded-full bg-brand text-[13px] text-white">
            +
          </div>
          <button
            type="button"
            className="absolute top-[46%] left-1/2 z-[3] flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full border-none bg-[rgba(16,24,40,0.9)] py-2.5 pr-[18px] pl-[14px] text-[12.5px] font-semibold text-white shadow-[0_8px_24px_rgba(16,24,40,0.3)] before:text-[9px] before:content-['▶'] max-560:px-[14px] max-560:py-2 max-560:text-[11px]"
          >
            Watch demo video
          </button>
        </div>

        <div className="border-l border-line p-[14px] max-960:hidden">
          <div className="mb-3 flex gap-2.5 text-[10.5px] font-semibold text-muted [&_span:first-child]:text-brand">
            <span>Core</span>
            <span>Triggers</span>
            <span>Apps</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {TOOLS.map((tool) => (
              <div
                key={tool}
                className={cn(
                  'rounded-lg border border-line px-1.5 py-2.5 text-center text-[9.5px] text-muted',
                  tool === 'Email' && 'border-[#d8ccfb] bg-[#f4f1ff] text-brand',
                )}
              >
                <i
                  className={cn(
                    'mx-auto mb-1.5 block size-4 rounded-[4px] bg-[#e4e7ec]',
                    tool === 'Email' && 'bg-[#d8ccfb]',
                  )}
                />
                {tool}
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-[-26px] left-4 z-[4] flex items-center gap-0 max-960:bottom-[-20px] max-960:left-3 max-960:origin-bottom-left max-960:scale-[0.85] max-560:hidden">
          <span className="size-[88px] shrink-0 rounded-full border-4 border-white bg-[radial-gradient(circle_at_35%_30%,#c9a886,#7d5a44_70%)] shadow-[0_8px_24px_rgba(16,24,40,0.18)]" />
          <span className="-ml-[14px] rounded-full bg-[rgba(16,24,40,0.85)] px-[14px] py-2 text-[11.5px] text-white">
            Introducing Flokana, Next-Gen Automation
          </span>
        </div>
      </div>
    </div>
  )
}

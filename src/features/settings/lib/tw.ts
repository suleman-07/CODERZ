export const settingsBtn =
  'inline-flex items-center justify-center gap-[7px] h-[36px] px-3 rounded-[10px] text-[13px] font-650 cursor-pointer transition-[background,border-color,color] duration-150 disabled:opacity-45 disabled:cursor-not-allowed'

export const settingsBtnPrimary = `${settingsBtn} border-0 bg-brand-grad text-white hover:brightness-[1.03]`

export const settingsBtnGhost = `${settingsBtn} border border-line bg-white text-ink hover:enabled:bg-lavender hover:enabled:border-[#ddd4ff] hover:enabled:text-brand-dark dark:bg-[#121a2b] dark:border-line dark:text-ink`

export const settingsBtnDanger = `${settingsBtn} border border-[#fecdca] bg-white text-[#b42318] hover:bg-[#fef3f2]`

export const settingsSave =
  'inline-flex items-center gap-1.5 h-[38px] px-[14px] border-0 rounded-[10px] bg-ink text-white text-[13px] font-650 cursor-pointer transition-colors duration-150 shrink-0 hover:enabled:bg-brand-dark disabled:opacity-45 disabled:cursor-not-allowed'

export const settingsBanner =
  'mb-4 py-[10px] px-3 rounded-[11px] text-[13px] font-[550]'

export const settingsBannerError = `${settingsBanner} bg-[#fef3f2] text-[#b42318] border border-[#fecdca]`

export const settingsBannerSuccess = `${settingsBanner} bg-[#ecfdf3] text-[#027a48] border border-[#abefc6]`

export const settingsCard =
  'grid gap-4 p-[18px] border border-line rounded-[16px] bg-white shadow-[0_1px_2px_rgba(16,24,40,0.03)] dark:bg-[#121a2b] dark:border-line dark:text-ink compact:min-h-[34px]'

export const settingsField =
  'grid gap-[7px] [&>span]:text-[12.5px] [&>span]:font-650 [&>span]:text-ink'

export const settingsControlFocus =
  'focus:outline-none focus:border-[rgba(109,75,240,0.45)] focus:shadow-[0_0_0_3px_var(--lavender-glow)]'

export const settingsInput = `w-full h-[42px] px-3 border border-line rounded-[11px] bg-white text-ink font-[inherit] text-[13.5px] transition-[border-color,box-shadow] duration-150 ${settingsControlFocus} dark:bg-[#121a2b] dark:border-line dark:text-ink`

export const settingsTextarea = `w-full min-h-[88px] py-[11px] px-3 resize-y border border-line rounded-[11px] bg-white text-ink font-[inherit] text-[13.5px] transition-[border-color,box-shadow] duration-150 ${settingsControlFocus} dark:bg-[#121a2b] dark:border-line dark:text-ink`

export const settingsSelect = settingsInput

export const settingsRow =
  'flex items-center justify-between gap-[18px] max-900:flex-col max-900:items-start [&+&]:pt-[14px] [&+&]:border-t [&+&]:border-line [&_strong]:block [&_strong]:text-[13.5px] [&_strong]:text-ink [&_p]:mt-[3px] [&_p]:text-muted [&_p]:text-[12.5px] [&_p]:leading-[1.45]'

export const settingsStack = 'grid gap-[14px]'

export const settingsPanel = 'min-w-0'

export const settingsPanelIntro = 'mb-4'

export const settingsPanelTitle = 'text-[18px] tracking-[-0.02em] text-ink'

export const settingsPanelDesc = 'mt-1 text-muted text-[13.5px]'

export const settingsLayout =
  'grid grid-cols-[220px_minmax(0,1fr)] gap-[22px] items-start max-900:grid-cols-1'

export const settingsPage =
  'max-w-[1080px] mx-auto pt-9 px-8 pb-[72px] compact:pt-6 max-900:pt-7 max-900:px-[18px] max-900:pb-14 dark:bg-canvas'

export const supportPage =
  'max-w-[1080px] mx-auto pt-9 px-8 pb-[72px] compact:pt-6 max-900:pt-7 max-900:px-[18px] max-900:pb-14'

export const pageEyebrow =
  'mb-2 text-xs font-bold tracking-[0.04em] uppercase text-brand'

export const pageTitle =
  'text-[clamp(28px,3.5vw,36px)] tracking-[-0.03em] leading-[1.15] text-ink'

export const pageLead = 'mt-2 max-w-[46ch] text-body text-[15px] leading-[1.5]'

export const pageHeader =
  'flex items-start justify-between gap-4 mb-7 max-900:flex-col'

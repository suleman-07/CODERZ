import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  Camera,
  Check,
  CreditCard,
  KeyRound,
  LogOut,
  ShieldCheck,
  Sparkles,
  Trash2,
} from 'lucide-react'
import { SettingsModal } from '@/features/settings/components/SettingsModal'
import { SettingsToggle } from '@/features/settings/components/SettingsToggle'
import {
  DEFAULT_SETTINGS,
  getInitials,
} from '@/features/settings/constants/defaults'
import {
  SETTINGS_SECTIONS,
  type SettingsSectionId,
} from '@/features/settings/constants/sections'
import { useSettings } from '@/features/settings/hooks/useSettings'
import { applyAppearance, readAvatarFile } from '@/features/settings/lib/storage'
import {
  pageEyebrow,
  pageHeader,
  pageLead,
  pageTitle,
  settingsBannerError,
  settingsBannerSuccess,
  settingsBtnDanger,
  settingsBtnGhost,
  settingsBtnPrimary,
  settingsCard,
  settingsField,
  settingsInput,
  settingsLayout,
  settingsPage,
  settingsPanel,
  settingsPanelDesc,
  settingsPanelIntro,
  settingsPanelTitle,
  settingsRow,
  settingsSave,
  settingsSelect,
  settingsStack,
  settingsTextarea,
} from '@/features/settings/lib/tw'
import type { AppSettings } from '@/features/settings/types'
import { cn } from '@/shared/lib/cn'

type ModalId =
  | 'password'
  | 'card'
  | 'delete'
  | 'upgrade'
  | 'signout'
  | null

const SECTION_IDS = new Set(SETTINGS_SECTIONS.map((item) => item.id))

function formatPasswordDate(iso: string) {
  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(iso))
}

export function SettingsPage() {
  const [params, setParams] = useSearchParams()
  const { settings, setSettings, persist } = useSettings()
  const [draft, setDraft] = useState<AppSettings>(settings)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [modal, setModal] = useState<ModalId>(null)
  const [passwordForm, setPasswordForm] = useState({
    current: '',
    next: '',
    confirm: '',
  })
  const [cardForm, setCardForm] = useState({
    name: '',
    number: '',
    expiry: '',
    cvc: '',
  })
  const [deleteConfirm, setDeleteConfirm] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)

  const sectionParam = params.get('section')
  const section: SettingsSectionId = SECTION_IDS.has(sectionParam as SettingsSectionId)
    ? (sectionParam as SettingsSectionId)
    : 'profile'

  useEffect(() => {
    setDraft(settings)
  }, [settings])

  useEffect(() => {
    if (section === 'appearance') applyAppearance(draft.appearance)
  }, [draft.appearance, section])

  const dirty = useMemo(
    () =>
      JSON.stringify({
        profile: draft.profile,
        preferences: draft.preferences,
        notifications: draft.notifications,
        appearance: draft.appearance,
      }) !==
      JSON.stringify({
        profile: settings.profile,
        preferences: settings.preferences,
        notifications: settings.notifications,
        appearance: settings.appearance,
      }),
    [draft, settings],
  )

  const active = SETTINGS_SECTIONS.find((item) => item.id === section)!
  const initials = getInitials(draft.profile.name)

  const setSection = (id: SettingsSectionId) => {
    const next = new URLSearchParams(params)
    if (id === 'profile') next.delete('section')
    else next.set('section', id)
    setParams(next, { replace: true })
  }

  const showNotice = (message: string) => {
    setNotice(message)
    window.setTimeout(() => setNotice(''), 2200)
  }

  const handleSave = () => {
    if (!draft.profile.name.trim()) {
      setError('Name is required.')
      return
    }
    if (!draft.profile.email.includes('@')) {
      setError('Enter a valid email address.')
      return
    }
    if (!draft.profile.username.trim()) {
      setError('Username is required.')
      return
    }

    setError('')
    persist(draft)
    setSaved(true)
    window.setTimeout(() => setSaved(false), 1800)
  }

  const handleAvatar = async (file: File | undefined) => {
    if (!file) return
    try {
      const avatarDataUrl = await readAvatarFile(file)
      setDraft((prev) => ({
        ...prev,
        profile: { ...prev.profile, avatarDataUrl },
      }))
      setError('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed.')
    }
  }

  const closeModal = () => {
    setModal(null)
    setPasswordForm({ current: '', next: '', confirm: '' })
    setCardForm({ name: '', number: '', expiry: '', cvc: '' })
    setDeleteConfirm('')
  }

  const updatePassword = () => {
    if (passwordForm.current.length < 6) {
      setError('Enter your current password.')
      return
    }
    if (passwordForm.next.length < 8) {
      setError('New password must be at least 8 characters.')
      return
    }
    if (passwordForm.next !== passwordForm.confirm) {
      setError('New passwords do not match.')
      return
    }

    const next = {
      ...settings,
      security: {
        ...settings.security,
        passwordUpdatedAt: new Date().toISOString(),
      },
    }
    persist(next)
    setError('')
    closeModal()
    showNotice('Password updated.')
  }

  const enableTwoFactor = () => {
    const next = {
      ...settings,
      security: { ...settings.security, twoFactorEnabled: true },
    }
    persist(next)
    showNotice('Two-factor authentication enabled.')
  }

  const disableTwoFactor = () => {
    const next = {
      ...settings,
      security: { ...settings.security, twoFactorEnabled: false },
    }
    persist(next)
    showNotice('Two-factor authentication disabled.')
  }

  const signOutOthers = () => {
    const next = {
      ...settings,
      security: {
        ...settings.security,
        sessions: settings.security.sessions.filter((session) => session.current),
      },
    }
    persist(next)
    closeModal()
    showNotice('Signed out of other sessions.')
  }

  const addCard = () => {
    const digits = cardForm.number.replace(/\s+/g, '')
    if (cardForm.name.trim().length < 2) {
      setError('Cardholder name is required.')
      return
    }
    if (digits.length < 12) {
      setError('Enter a valid card number.')
      return
    }
    if (!/^\d{2}\/\d{2}$/.test(cardForm.expiry)) {
      setError('Use expiry format MM/YY.')
      return
    }
    if (cardForm.cvc.length < 3) {
      setError('Enter a valid CVC.')
      return
    }

    const next = {
      ...settings,
      billing: {
        ...settings.billing,
        cardLast4: digits.slice(-4),
        cardBrand: digits.startsWith('4') ? 'Visa' : 'Card',
      },
    }
    persist(next)
    setError('')
    closeModal()
    showNotice('Payment method added.')
  }

  const upgradePlan = () => {
    const invoice = {
      id: `inv_${Date.now()}`,
      date: new Date().toISOString(),
      amount: '$29.00',
      status: 'paid' as const,
    }
    const next = {
      ...settings,
      billing: {
        ...settings.billing,
        plan: 'pro' as const,
        creditsLeft: 500,
        cardLast4: settings.billing.cardLast4 ?? '4242',
        cardBrand: settings.billing.cardBrand ?? 'Visa',
      },
      invoices: [invoice, ...settings.invoices],
    }
    persist(next)
    closeModal()
    showNotice('Upgraded to Pro.')
  }

  const deleteAccount = () => {
    if (deleteConfirm !== 'DELETE') {
      setError('Type DELETE to confirm.')
      return
    }
    localStorage.removeItem('flokana.settings')
    setSettings(structuredClone(DEFAULT_SETTINGS))
    closeModal()
    window.location.href = '/'
  }

  const canSave =
    section === 'profile' ||
    section === 'preferences' ||
    section === 'notifications' ||
    section === 'appearance'

  return (
    <div className={settingsPage}>
      <header className={pageHeader}>
        <div>
          <p className={pageEyebrow}>Account</p>
          <h1 className={pageTitle}>Settings</h1>
          <p className={pageLead}>
            Manage your profile, workspace defaults, and billing for Flokana.
          </p>
        </div>
        {canSave && (
          <button
            type="button"
            className={cn(settingsSave, saved && 'bg-[#12b76a] opacity-100')}
            onClick={handleSave}
            disabled={!dirty && !saved}
          >
            {saved ? (
              <>
                <Check size={15} aria-hidden="true" />
                Saved
              </>
            ) : (
              'Save changes'
            )}
          </button>
        )}
      </header>

      {(error || notice) && (
        <div
          className={error ? settingsBannerError : settingsBannerSuccess}
          role="status"
        >
          {error || notice}
        </div>
      )}

      <div className={settingsLayout}>
        <nav
          className="sticky top-5 grid gap-1 max-900:static max-900:grid-flow-col max-900:auto-cols-max max-900:overflow-x-auto max-900:pb-1"
          aria-label="Settings sections"
        >
          {SETTINGS_SECTIONS.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                type="button"
                className={cn(
                  'flex min-h-10 w-full cursor-pointer items-center gap-2.5 rounded-[11px] border-0 bg-transparent px-3 py-2 text-left text-[13.5px] font-medium text-body transition-[background,color] duration-150 hover:bg-lavender hover:text-brand-dark [&_svg]:shrink-0 [&_svg]:text-muted hover:[&_svg]:text-brand compact:min-h-[34px]',
                  section === item.id &&
                    'bg-lavender font-semibold text-brand-dark [&_svg]:text-brand',
                )}
                onClick={() => setSection(item.id)}
              >
                <Icon size={16} aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            )
          })}
        </nav>

        <section className={settingsPanel} aria-labelledby="settings-panel-title">
          <div className={settingsPanelIntro}>
            <h2 id="settings-panel-title" className={settingsPanelTitle}>
              {active.label}
            </h2>
            <p className={settingsPanelDesc}>{active.description}</p>
          </div>

          {section === 'profile' && (
            <div className={settingsStack}>
              <div
                className={`${settingsCard} flex items-center justify-between gap-4 max-900:flex-col max-900:items-start`}
              >
                <div className="flex items-center gap-3">
                  {draft.profile.avatarDataUrl ? (
                    <img
                      className="inline-flex size-[52px] shrink-0 rounded-[14px] object-cover p-0"
                      src={draft.profile.avatarDataUrl}
                      alt=""
                    />
                  ) : (
                    <span
                      className="inline-flex size-[52px] shrink-0 items-center justify-center rounded-[14px] bg-[linear-gradient(145deg,#1f2a44,#0e1b3d)] text-sm font-bold text-white"
                      aria-hidden="true"
                    >
                      {initials || 'IA'}
                    </span>
                  )}
                  <div>
                    <strong className="block text-[13.5px] text-ink">Profile photo</strong>
                    <p className="text-[12.5px] leading-[1.45] text-muted">
                      PNG or JPG up to 2MB.
                    </p>
                  </div>
                </div>
                <div className="inline-flex shrink-0 items-center gap-2">
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    hidden
                    onChange={(event) => handleAvatar(event.target.files?.[0])}
                  />
                  <button
                    type="button"
                    className={settingsBtnGhost}
                    onClick={() => fileRef.current?.click()}
                  >
                    <Camera size={15} aria-hidden="true" />
                    Upload
                  </button>
                  {draft.profile.avatarDataUrl && (
                    <button
                      type="button"
                      className={settingsBtnGhost}
                      onClick={() =>
                        setDraft((prev) => ({
                          ...prev,
                          profile: { ...prev.profile, avatarDataUrl: null },
                        }))
                      }
                    >
                      Remove
                    </button>
                  )}
                </div>
              </div>

              <div className={settingsCard}>
                <label className={settingsField}>
                  <span>Full name</span>
                  <input
                    className={settingsInput}
                    value={draft.profile.name}
                    onChange={(event) =>
                      setDraft((prev) => ({
                        ...prev,
                        profile: { ...prev.profile, name: event.target.value },
                      }))
                    }
                  />
                </label>
                <label className={settingsField}>
                  <span>Email</span>
                  <input
                    className={settingsInput}
                    type="email"
                    value={draft.profile.email}
                    onChange={(event) =>
                      setDraft((prev) => ({
                        ...prev,
                        profile: { ...prev.profile, email: event.target.value },
                      }))
                    }
                  />
                </label>
                <label className={settingsField}>
                  <span>Username</span>
                  <div className="flex items-center overflow-hidden rounded-[11px] border border-line bg-white pl-3 transition-[border-color,box-shadow] duration-150 focus-within:border-[rgba(109,75,240,0.45)] focus-within:shadow-[0_0_0_3px_var(--lavender-glow)] dark:border-line dark:bg-[#121a2b] dark:text-ink">
                    <em className="shrink-0 not-italic text-[13px] text-faint">
                      flokana.dev/
                    </em>
                    <input
                      className="h-10 w-full border-0 bg-transparent py-0 pl-0.5 text-[13.5px] text-ink shadow-none focus:shadow-none focus:outline-none dark:text-ink"
                      value={draft.profile.username}
                      onChange={(event) =>
                        setDraft((prev) => ({
                          ...prev,
                          profile: {
                            ...prev.profile,
                            username: event.target.value
                              .toLowerCase()
                              .replace(/[^a-z0-9-_]/g, ''),
                          },
                        }))
                      }
                    />
                  </div>
                </label>
                <label className={settingsField}>
                  <span>Bio</span>
                  <textarea
                    className={settingsTextarea}
                    rows={3}
                    value={draft.profile.bio}
                    onChange={(event) =>
                      setDraft((prev) => ({
                        ...prev,
                        profile: { ...prev.profile, bio: event.target.value },
                      }))
                    }
                  />
                </label>
              </div>
            </div>
          )}

          {section === 'preferences' && (
            <div className={settingsStack}>
              <div className={settingsCard}>
                <label className={settingsField}>
                  <span>Default build mode</span>
                  <select
                    className={settingsSelect}
                    value={draft.preferences.defaultMode}
                    onChange={(event) =>
                      setDraft((prev) => ({
                        ...prev,
                        preferences: {
                          ...prev.preferences,
                          defaultMode: event.target.value as AppSettings['preferences']['defaultMode'],
                        },
                      }))
                    }
                  >
                    <option value="agent">Agent</option>
                    <option value="chat">Chat</option>
                    <option value="plan">Plan</option>
                  </select>
                </label>
                <label className={settingsField}>
                  <span>Language</span>
                  <select
                    className={settingsSelect}
                    value={draft.preferences.language}
                    onChange={(event) =>
                      setDraft((prev) => ({
                        ...prev,
                        preferences: {
                          ...prev.preferences,
                          language: event.target.value,
                        },
                      }))
                    }
                  >
                    <option value="en">English</option>
                    <option value="es">Español</option>
                    <option value="fr">Français</option>
                    <option value="de">Deutsch</option>
                  </select>
                </label>
              </div>

              <div className={settingsCard}>
                <div className={settingsRow}>
                  <div>
                    <strong>Auto-open preview</strong>
                    <p>Show live preview when a build finishes.</p>
                  </div>
                  <SettingsToggle
                    label="Auto-open preview"
                    checked={draft.preferences.autoPreview}
                    onChange={(autoPreview) =>
                      setDraft((prev) => ({
                        ...prev,
                        preferences: { ...prev.preferences, autoPreview },
                      }))
                    }
                  />
                </div>
                <div className={settingsRow}>
                  <div>
                    <strong>Resume latest project</strong>
                    <p>Open your most recent project when you sign in.</p>
                  </div>
                  <SettingsToggle
                    label="Resume latest project"
                    checked={draft.preferences.openLatestProject}
                    onChange={(openLatestProject) =>
                      setDraft((prev) => ({
                        ...prev,
                        preferences: { ...prev.preferences, openLatestProject },
                      }))
                    }
                  />
                </div>
              </div>
            </div>
          )}

          {section === 'notifications' && (
            <div className={settingsCard}>
              {(
                [
                  ['buildComplete', 'Build complete', 'Get notified when a project finishes building.'],
                  ['productUpdates', 'Product updates', 'New features and improvements from Flokana.'],
                  ['weeklyDigest', 'Weekly digest', 'A summary of your projects and credit usage.'],
                  ['marketing', 'Tips & offers', 'Occasional product tips and partner offers.'],
                ] as const
              ).map(([key, title, copy]) => (
                <div key={key} className={settingsRow}>
                  <div>
                    <strong>{title}</strong>
                    <p>{copy}</p>
                  </div>
                  <SettingsToggle
                    label={title}
                    checked={draft.notifications[key]}
                    onChange={(value) =>
                      setDraft((prev) => ({
                        ...prev,
                        notifications: { ...prev.notifications, [key]: value },
                      }))
                    }
                  />
                </div>
              ))}
            </div>
          )}

          {section === 'appearance' && (
            <div className={settingsCard}>
              <p className="text-[12.5px] font-650 text-ink">Density</p>
              <div className="grid grid-cols-2 gap-2.5 max-900:grid-cols-1">
                {(
                  [
                    ['comfortable', 'Comfortable'],
                    ['compact', 'Compact'],
                  ] as const
                ).map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    className={cn(
                      'flex min-h-12 cursor-pointer items-center rounded-brand border border-line bg-soft px-3 py-3 text-left text-[13px] font-semibold text-body transition-[border-color,background,color] duration-150 hover:border-[#ddd4ff] hover:bg-lavender hover:text-brand-dark dark:border-line dark:bg-[#121a2b] dark:text-ink',
                      draft.appearance.density === value &&
                        'border-[rgba(109,75,240,0.45)] bg-lavender text-brand-dark shadow-[0_0_0_3px_var(--lavender-glow)]',
                    )}
                    onClick={() =>
                      setDraft((prev) => ({
                        ...prev,
                        appearance: { ...prev.appearance, density: value },
                      }))
                    }
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {section === 'billing' && (
            <div className={settingsStack}>
              <div className="rounded-[18px] border border-[#e7e0ff] bg-[radial-gradient(180px_90px_at_100%_0%,rgba(230,75,180,0.14),transparent_70%),linear-gradient(160deg,#f7f4ff,#fff)] p-[22px]">
                <div className="mb-3 inline-flex h-7 items-center gap-1.5 rounded-full border border-[#e7e0ff] bg-white px-2.5 text-xs font-650 text-brand-dark">
                  <Sparkles size={14} aria-hidden="true" />
                  {settings.billing.plan === 'pro' ? 'Pro plan' : 'Free plan'}
                </div>
                <h3 className="text-[20px] tracking-[-0.02em] text-ink">
                  {settings.billing.plan === 'pro'
                    ? 'You are on Pro'
                    : 'Upgrade for more credits'}
                </h3>
                <p className="mt-1.5 max-w-[46ch] text-[12.5px] leading-[1.45] text-muted">
                  {settings.billing.plan === 'pro'
                    ? 'Private projects, priority builds, and higher monthly credit limits are unlocked.'
                    : 'Unlock private projects, priority builds, custom domains, and higher monthly credit limits.'}
                </p>
                <div className="my-[18px] flex gap-6">
                  <div>
                    <strong className="block text-[22px] tracking-[-0.03em] text-ink">
                      {settings.billing.creditsLeft}
                    </strong>
                    <span className="text-xs text-muted">credits left</span>
                  </div>
                  <div>
                    <strong className="block text-[22px] tracking-[-0.03em] text-ink">
                      {settings.billing.activeProjects}
                    </strong>
                    <span className="text-xs text-muted">active projects</span>
                  </div>
                </div>
                {settings.billing.plan === 'free' ? (
                  <button
                    type="button"
                    className={settingsBtnPrimary}
                    onClick={() => {
                      setError('')
                      setModal('upgrade')
                    }}
                  >
                    <CreditCard size={15} aria-hidden="true" />
                    Upgrade to Pro
                  </button>
                ) : (
                  <button
                    type="button"
                    className={settingsBtnGhost}
                    onClick={() => {
                      persist({
                        ...settings,
                        billing: {
                          ...settings.billing,
                          plan: 'free',
                          creditsLeft: 42,
                        },
                      })
                      showNotice('Switched back to Free plan.')
                    }}
                  >
                    Manage plan
                  </button>
                )}
              </div>

              <div className={settingsCard}>
                <div className={settingsRow}>
                  <div>
                    <strong>Payment method</strong>
                    <p>
                      {settings.billing.cardLast4
                        ? `${settings.billing.cardBrand} ending in ${settings.billing.cardLast4}`
                        : 'No card on file yet.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    className={settingsBtnGhost}
                    onClick={() => {
                      setError('')
                      setModal('card')
                    }}
                  >
                    {settings.billing.cardLast4 ? 'Update card' : 'Add card'}
                  </button>
                </div>

                <div className="grid gap-2.5">
                  <div className={settingsRow}>
                    <div>
                      <strong>Invoices</strong>
                      <p>
                        {settings.invoices.length
                          ? 'Recent billing history'
                          : 'Billing history will show here after your first payment.'}
                      </p>
                    </div>
                  </div>
                  {settings.invoices.map((invoice) => (
                    <div
                      key={invoice.id}
                      className="flex items-center justify-between gap-3 rounded-brand border border-line bg-soft p-3"
                    >
                      <div>
                        <strong className="block text-[13px] text-ink">{invoice.id}</strong>
                        <p className="mt-0.5 text-xs text-muted">
                          {formatPasswordDate(invoice.date)} · {invoice.status}
                        </p>
                      </div>
                      <span className="text-[13px] font-bold text-ink">{invoice.amount}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {section === 'security' && (
            <div className={settingsStack}>
              <div className={settingsCard}>
                <div className={settingsRow}>
                  <div>
                    <strong>Password</strong>
                    <p>
                      Last changed {formatPasswordDate(settings.security.passwordUpdatedAt)}.
                    </p>
                  </div>
                  <button
                    type="button"
                    className={settingsBtnGhost}
                    onClick={() => {
                      setError('')
                      setModal('password')
                    }}
                  >
                    <KeyRound size={15} aria-hidden="true" />
                    Update
                  </button>
                </div>
                <div className={settingsRow}>
                  <div>
                    <strong>Two-factor authentication</strong>
                    <p>
                      {settings.security.twoFactorEnabled
                        ? 'Authenticator app is enabled on this account.'
                        : 'Add an extra layer of protection to your account.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    className={settingsBtnGhost}
                    onClick={() =>
                      settings.security.twoFactorEnabled
                        ? disableTwoFactor()
                        : enableTwoFactor()
                    }
                  >
                    <ShieldCheck size={15} aria-hidden="true" />
                    {settings.security.twoFactorEnabled ? 'Disable' : 'Enable'}
                  </button>
                </div>
              </div>

              <div className={settingsCard}>
                <div className={settingsRow}>
                  <div>
                    <strong>Active sessions</strong>
                    <p>
                      {settings.security.sessions.length} device
                      {settings.security.sessions.length === 1 ? '' : 's'} signed in
                    </p>
                  </div>
                  <button
                    type="button"
                    className={settingsBtnGhost}
                    disabled={settings.security.sessions.length <= 1}
                    onClick={() => {
                      setError('')
                      setModal('signout')
                    }}
                  >
                    <LogOut size={15} aria-hidden="true" />
                    Sign out others
                  </button>
                </div>
                <div className="grid gap-2.5">
                  {settings.security.sessions.map((session) => (
                    <div
                      key={session.id}
                      className="flex items-center justify-between gap-3 rounded-brand border border-line bg-soft p-3"
                    >
                      <div>
                        <strong className="block text-[13px] text-ink">
                          {session.device}
                          {session.current ? ' · Current' : ''}
                        </strong>
                        <p className="mt-0.5 text-xs text-muted">
                          {session.location} · {session.lastActive}
                        </p>
                      </div>
                      {!session.current && (
                        <button
                          type="button"
                          className={settingsBtnGhost}
                          onClick={() => {
                            persist({
                              ...settings,
                              security: {
                                ...settings.security,
                                sessions: settings.security.sessions.filter(
                                  (item) => item.id !== session.id,
                                ),
                              },
                            })
                            showNotice('Session signed out.')
                          }}
                        >
                          Revoke
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {section === 'delete-account' && (
            <div
              className={`${settingsCard} border-[#fecdca] bg-[linear-gradient(180deg,#fff8f7,#fff)]`}
            >
              <div className={settingsRow}>
                <div>
                  <strong>Delete this account</strong>
                  <p>
                    This removes your profile, projects, and workspace data. This cannot be undone.
                  </p>
                </div>
                <button
                  type="button"
                  className={settingsBtnDanger}
                  onClick={() => {
                    setError('')
                    setModal('delete')
                  }}
                >
                  <Trash2 size={15} aria-hidden="true" />
                  Delete
                </button>
              </div>
            </div>
          )}
        </section>
      </div>

      {modal === 'password' && (
        <SettingsModal
          title="Update password"
          description="Choose a strong password you have not used elsewhere."
          onClose={closeModal}
          footer={
            <>
              <button type="button" className={settingsBtnGhost} onClick={closeModal}>
                Cancel
              </button>
              <button type="button" className={settingsBtnPrimary} onClick={updatePassword}>
                Update password
              </button>
            </>
          }
        >
          <label className={settingsField}>
            <span>Current password</span>
            <input
              className={settingsInput}
              type="password"
              value={passwordForm.current}
              onChange={(event) =>
                setPasswordForm((prev) => ({ ...prev, current: event.target.value }))
              }
            />
          </label>
          <label className={settingsField}>
            <span>New password</span>
            <input
              className={settingsInput}
              type="password"
              value={passwordForm.next}
              onChange={(event) =>
                setPasswordForm((prev) => ({ ...prev, next: event.target.value }))
              }
            />
          </label>
          <label className={settingsField}>
            <span>Confirm new password</span>
            <input
              className={settingsInput}
              type="password"
              value={passwordForm.confirm}
              onChange={(event) =>
                setPasswordForm((prev) => ({ ...prev, confirm: event.target.value }))
              }
            />
          </label>
        </SettingsModal>
      )}

      {modal === 'card' && (
        <SettingsModal
          title={settings.billing.cardLast4 ? 'Update card' : 'Add payment method'}
          description="Card details are stored locally for this demo only."
          onClose={closeModal}
          footer={
            <>
              <button type="button" className={settingsBtnGhost} onClick={closeModal}>
                Cancel
              </button>
              <button type="button" className={settingsBtnPrimary} onClick={addCard}>
                Save card
              </button>
            </>
          }
        >
          <label className={settingsField}>
            <span>Name on card</span>
            <input
              className={settingsInput}
              value={cardForm.name}
              onChange={(event) =>
                setCardForm((prev) => ({ ...prev, name: event.target.value }))
              }
            />
          </label>
          <label className={settingsField}>
            <span>Card number</span>
            <input
              className={settingsInput}
              inputMode="numeric"
              placeholder="4242 4242 4242 4242"
              value={cardForm.number}
              onChange={(event) =>
                setCardForm((prev) => ({ ...prev, number: event.target.value }))
              }
            />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className={settingsField}>
              <span>Expiry</span>
              <input
                className={settingsInput}
                placeholder="MM/YY"
                value={cardForm.expiry}
                onChange={(event) =>
                  setCardForm((prev) => ({ ...prev, expiry: event.target.value }))
                }
              />
            </label>
            <label className={settingsField}>
              <span>CVC</span>
              <input
                className={settingsInput}
                inputMode="numeric"
                value={cardForm.cvc}
                onChange={(event) =>
                  setCardForm((prev) => ({ ...prev, cvc: event.target.value }))
                }
              />
            </label>
          </div>
        </SettingsModal>
      )}

      {modal === 'upgrade' && (
        <SettingsModal
          title="Upgrade to Pro"
          description="$29/month · 500 credits · private projects · priority builds"
          onClose={closeModal}
          footer={
            <>
              <button type="button" className={settingsBtnGhost} onClick={closeModal}>
                Not now
              </button>
              <button type="button" className={settingsBtnPrimary} onClick={upgradePlan}>
                Confirm upgrade
              </button>
            </>
          }
        >
          <div>
            <p className="mb-2 text-[13px] font-650 text-ink">Includes:</p>
            <ul className="grid gap-2 pl-[18px] text-[13.5px] text-body">
              <li>500 monthly credits</li>
              <li>Private projects and custom domains</li>
              <li>Priority build queue</li>
              <li>Team sharing coming soon</li>
            </ul>
          </div>
        </SettingsModal>
      )}

      {modal === 'signout' && (
        <SettingsModal
          title="Sign out other sessions?"
          description="You will stay signed in on this device."
          onClose={closeModal}
          footer={
            <>
              <button type="button" className={settingsBtnGhost} onClick={closeModal}>
                Cancel
              </button>
              <button type="button" className={settingsBtnPrimary} onClick={signOutOthers}>
                Sign out others
              </button>
            </>
          }
        >
          <p className="mt-1 text-[13px] leading-[1.45] text-muted">
            This revokes {settings.security.sessions.filter((item) => !item.current).length} other
            active session
            {settings.security.sessions.filter((item) => !item.current).length === 1 ? '' : 's'}.
          </p>
        </SettingsModal>
      )}

      {modal === 'delete' && (
        <SettingsModal
          title="Delete account"
          description="This cannot be undone. Type DELETE to confirm."
          onClose={closeModal}
          footer={
            <>
              <button type="button" className={settingsBtnGhost} onClick={closeModal}>
                Cancel
              </button>
              <button
                type="button"
                className={settingsBtnDanger}
                onClick={deleteAccount}
              >
                Delete account
              </button>
            </>
          }
        >
          <label className={settingsField}>
            <span>Confirmation</span>
            <input
              className={settingsInput}
              value={deleteConfirm}
              placeholder="DELETE"
              onChange={(event) => setDeleteConfirm(event.target.value)}
            />
          </label>
        </SettingsModal>
      )}
    </div>
  )
}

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
    <div className="settings-page">
      <header className="settings-page__header">
        <div>
          <p className="settings-page__eyebrow">Account</p>
          <h1>Settings</h1>
          <p className="settings-page__lead">
            Manage your profile, workspace defaults, and billing for Flokana.
          </p>
        </div>
        {canSave && (
          <button
            type="button"
            className={cn('settings-save', saved && 'is-saved')}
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
          className={cn('settings-banner', error ? 'is-error' : 'is-success')}
          role="status"
        >
          {error || notice}
        </div>
      )}

      <div className="settings-layout">
        <nav className="settings-nav" aria-label="Settings sections">
          {SETTINGS_SECTIONS.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                type="button"
                className={cn(
                  'settings-nav__item',
                  section === item.id && 'is-active',
                )}
                onClick={() => setSection(item.id)}
              >
                <Icon size={16} aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            )
          })}
        </nav>

        <section className="settings-panel" aria-labelledby="settings-panel-title">
          <div className="settings-panel__intro">
            <h2 id="settings-panel-title">{active.label}</h2>
            <p>{active.description}</p>
          </div>

          {section === 'profile' && (
            <div className="settings-stack">
              <div className="settings-card settings-card--row">
                <div className="settings-avatar-block">
                  {draft.profile.avatarDataUrl ? (
                    <img
                      className="settings-avatar settings-avatar--image"
                      src={draft.profile.avatarDataUrl}
                      alt=""
                    />
                  ) : (
                    <span className="settings-avatar" aria-hidden="true">
                      {initials || 'IA'}
                    </span>
                  )}
                  <div>
                    <strong>Profile photo</strong>
                    <p>PNG or JPG up to 2MB.</p>
                  </div>
                </div>
                <div className="settings-inline-actions">
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    hidden
                    onChange={(event) => handleAvatar(event.target.files?.[0])}
                  />
                  <button
                    type="button"
                    className="settings-btn settings-btn--ghost"
                    onClick={() => fileRef.current?.click()}
                  >
                    <Camera size={15} aria-hidden="true" />
                    Upload
                  </button>
                  {draft.profile.avatarDataUrl && (
                    <button
                      type="button"
                      className="settings-btn settings-btn--ghost"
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

              <div className="settings-card">
                <label className="settings-field">
                  <span>Full name</span>
                  <input
                    value={draft.profile.name}
                    onChange={(event) =>
                      setDraft((prev) => ({
                        ...prev,
                        profile: { ...prev.profile, name: event.target.value },
                      }))
                    }
                  />
                </label>
                <label className="settings-field">
                  <span>Email</span>
                  <input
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
                <label className="settings-field">
                  <span>Username</span>
                  <div className="settings-input-affix">
                    <em>flokana.dev/</em>
                    <input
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
                <label className="settings-field">
                  <span>Bio</span>
                  <textarea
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
            <div className="settings-stack">
              <div className="settings-card">
                <label className="settings-field">
                  <span>Default build mode</span>
                  <select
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
                <label className="settings-field">
                  <span>Language</span>
                  <select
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

              <div className="settings-card">
                <div className="settings-row">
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
                <div className="settings-row">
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
            <div className="settings-card">
              {(
                [
                  ['buildComplete', 'Build complete', 'Get notified when a project finishes building.'],
                  ['productUpdates', 'Product updates', 'New features and improvements from Flokana.'],
                  ['weeklyDigest', 'Weekly digest', 'A summary of your projects and credit usage.'],
                  ['marketing', 'Tips & offers', 'Occasional product tips and partner offers.'],
                ] as const
              ).map(([key, title, copy]) => (
                <div key={key} className="settings-row">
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
            <div className="settings-stack">
              <div className="settings-card">
                <p className="settings-label">Theme</p>
                <div className="settings-choice-grid">
                  {(
                    [
                      ['light', 'Light'],
                      ['system', 'System'],
                      ['dark', 'Dark'],
                    ] as const
                  ).map(([value, label]) => (
                    <button
                      key={value}
                      type="button"
                      className={cn(
                        'settings-choice',
                        draft.appearance.theme === value && 'is-active',
                      )}
                      onClick={() =>
                        setDraft((prev) => ({
                          ...prev,
                          appearance: { ...prev.appearance, theme: value },
                        }))
                      }
                    >
                      <span
                        className={`settings-choice__swatch settings-choice__swatch--${value}`}
                      />
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="settings-card">
                <p className="settings-label">Density</p>
                <div className="settings-choice-grid settings-choice-grid--2">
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
                        'settings-choice',
                        draft.appearance.density === value && 'is-active',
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
            </div>
          )}

          {section === 'billing' && (
            <div className="settings-stack">
              <div className="settings-plan">
                <div className="settings-plan__badge">
                  <Sparkles size={14} aria-hidden="true" />
                  {settings.billing.plan === 'pro' ? 'Pro plan' : 'Free plan'}
                </div>
                <h3>
                  {settings.billing.plan === 'pro'
                    ? 'You are on Pro'
                    : 'Upgrade for more credits'}
                </h3>
                <p>
                  {settings.billing.plan === 'pro'
                    ? 'Private projects, priority builds, and higher monthly credit limits are unlocked.'
                    : 'Unlock private projects, priority builds, custom domains, and higher monthly credit limits.'}
                </p>
                <div className="settings-plan__meta">
                  <div>
                    <strong>{settings.billing.creditsLeft}</strong>
                    <span>credits left</span>
                  </div>
                  <div>
                    <strong>{settings.billing.activeProjects}</strong>
                    <span>active projects</span>
                  </div>
                </div>
                {settings.billing.plan === 'free' ? (
                  <button
                    type="button"
                    className="settings-btn settings-btn--primary"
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
                    className="settings-btn settings-btn--ghost"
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

              <div className="settings-card">
                <div className="settings-row">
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
                    className="settings-btn settings-btn--ghost"
                    onClick={() => {
                      setError('')
                      setModal('card')
                    }}
                  >
                    {settings.billing.cardLast4 ? 'Update card' : 'Add card'}
                  </button>
                </div>

                <div className="settings-invoice-list">
                  <div className="settings-row">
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
                    <div key={invoice.id} className="settings-invoice">
                      <div>
                        <strong>{invoice.id}</strong>
                        <p>
                          {formatPasswordDate(invoice.date)} · {invoice.status}
                        </p>
                      </div>
                      <span>{invoice.amount}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {section === 'security' && (
            <div className="settings-stack">
              <div className="settings-card">
                <div className="settings-row">
                  <div>
                    <strong>Password</strong>
                    <p>
                      Last changed {formatPasswordDate(settings.security.passwordUpdatedAt)}.
                    </p>
                  </div>
                  <button
                    type="button"
                    className="settings-btn settings-btn--ghost"
                    onClick={() => {
                      setError('')
                      setModal('password')
                    }}
                  >
                    <KeyRound size={15} aria-hidden="true" />
                    Update
                  </button>
                </div>
                <div className="settings-row">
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
                    className="settings-btn settings-btn--ghost"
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

              <div className="settings-card">
                <div className="settings-row">
                  <div>
                    <strong>Active sessions</strong>
                    <p>
                      {settings.security.sessions.length} device
                      {settings.security.sessions.length === 1 ? '' : 's'} signed in
                    </p>
                  </div>
                  <button
                    type="button"
                    className="settings-btn settings-btn--ghost"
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
                <div className="settings-session-list">
                  {settings.security.sessions.map((session) => (
                    <div key={session.id} className="settings-session">
                      <div>
                        <strong>
                          {session.device}
                          {session.current ? ' · Current' : ''}
                        </strong>
                        <p>
                          {session.location} · {session.lastActive}
                        </p>
                      </div>
                      {!session.current && (
                        <button
                          type="button"
                          className="settings-btn settings-btn--ghost"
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

              <div className="settings-card settings-card--danger">
                <div className="settings-row">
                  <div>
                    <strong>Delete account</strong>
                    <p>Permanently remove your workspace and project data.</p>
                  </div>
                  <button
                    type="button"
                    className="settings-btn settings-btn--danger"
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
              <button type="button" className="settings-btn settings-btn--ghost" onClick={closeModal}>
                Cancel
              </button>
              <button type="button" className="settings-btn settings-btn--primary" onClick={updatePassword}>
                Update password
              </button>
            </>
          }
        >
          <label className="settings-field">
            <span>Current password</span>
            <input
              type="password"
              value={passwordForm.current}
              onChange={(event) =>
                setPasswordForm((prev) => ({ ...prev, current: event.target.value }))
              }
            />
          </label>
          <label className="settings-field">
            <span>New password</span>
            <input
              type="password"
              value={passwordForm.next}
              onChange={(event) =>
                setPasswordForm((prev) => ({ ...prev, next: event.target.value }))
              }
            />
          </label>
          <label className="settings-field">
            <span>Confirm new password</span>
            <input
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
              <button type="button" className="settings-btn settings-btn--ghost" onClick={closeModal}>
                Cancel
              </button>
              <button type="button" className="settings-btn settings-btn--primary" onClick={addCard}>
                Save card
              </button>
            </>
          }
        >
          <label className="settings-field">
            <span>Name on card</span>
            <input
              value={cardForm.name}
              onChange={(event) =>
                setCardForm((prev) => ({ ...prev, name: event.target.value }))
              }
            />
          </label>
          <label className="settings-field">
            <span>Card number</span>
            <input
              inputMode="numeric"
              placeholder="4242 4242 4242 4242"
              value={cardForm.number}
              onChange={(event) =>
                setCardForm((prev) => ({ ...prev, number: event.target.value }))
              }
            />
          </label>
          <div className="settings-field-grid">
            <label className="settings-field">
              <span>Expiry</span>
              <input
                placeholder="MM/YY"
                value={cardForm.expiry}
                onChange={(event) =>
                  setCardForm((prev) => ({ ...prev, expiry: event.target.value }))
                }
              />
            </label>
            <label className="settings-field">
              <span>CVC</span>
              <input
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
              <button type="button" className="settings-btn settings-btn--ghost" onClick={closeModal}>
                Not now
              </button>
              <button type="button" className="settings-btn settings-btn--primary" onClick={upgradePlan}>
                Confirm upgrade
              </button>
            </>
          }
        >
          <div className="settings-upgrade-list">
            <p>Includes:</p>
            <ul>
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
              <button type="button" className="settings-btn settings-btn--ghost" onClick={closeModal}>
                Cancel
              </button>
              <button type="button" className="settings-btn settings-btn--primary" onClick={signOutOthers}>
                Sign out others
              </button>
            </>
          }
        >
          <p className="settings-modal__copy">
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
              <button type="button" className="settings-btn settings-btn--ghost" onClick={closeModal}>
                Cancel
              </button>
              <button
                type="button"
                className="settings-btn settings-btn--danger"
                onClick={deleteAccount}
              >
                Delete account
              </button>
            </>
          }
        >
          <label className="settings-field">
            <span>Confirmation</span>
            <input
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

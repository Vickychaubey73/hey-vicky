import { useCallback, useEffect, useRef, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { Download, QrCode, Share2 } from 'lucide-react'
import { profileConfig } from './config/profile'
import { copyToClipboard } from './utils/clipboard'
import { downloadVCard } from './utils/vcard'
import { ThemeToggle } from './components/ThemeToggle'
import { ProfileSection } from './components/ProfileSection'
import { LinkCard } from './components/LinkCard'
import { ResourcesSection } from './components/ResourcesSection'
import { QrModal } from './components/QrModal'
import { Footer } from './components/Footer'
import { Toast } from './components/Toast'

const THEME_STORAGE_KEY = 'hey-vicky-theme'

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY) === 'dark' ? 'dark' : 'light'
    } catch {
      return 'light'
    }
  })
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [resourcesOpen, setResourcesOpen] = useState(false)
  const [qrOpen, setQrOpen] = useState(false)
  const [toast, setToast] = useState(null)

  const toastTimerRef = useRef(null)
  const copyTimerRef = useRef(null)
  const resourcesAnchorRef = useRef(null)

  const showToast = useCallback((message, type = 'success') => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    setToast({ id: Date.now(), message, type })
    toastTimerRef.current = setTimeout(() => {
      setToast(null)
    }, 2800)
  }, [])

  useEffect(() => {
    const root = document.documentElement
    const themeMeta = document.querySelector('meta[name="theme-color"]')

    if (theme === 'dark') {
      root.classList.add('dark')
      if (themeMeta) themeMeta.setAttribute('content', '#07130F')
    } else {
      root.classList.remove('dark')
      if (themeMeta) themeMeta.setAttribute('content', '#E7F3ED')
    }

    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch {
      // Ignore storage errors in restricted WebViews
    }
  }, [theme])

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
    }
  }, [])

  const shareUrl =
    profileConfig.site.canonicalUrl ||
    (typeof window !== 'undefined' ? window.location.href : '')

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  const handleCopyEmail = async () => {
    const email = profileConfig.person.email?.trim()
    if (!email) {
      showToast('Email not configured yet — add it in src/config/profile.js', 'info')
      return
    }

    const ok = await copyToClipboard(email)
    if (ok) {
      setCopiedEmail(true)
      showToast('Email copied successfully!')
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
      copyTimerRef.current = setTimeout(() => setCopiedEmail(false), 2000)
    } else {
      showToast('Unable to copy automatically — please copy manually', 'info')
    }
  }

  const handleShare = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: profileConfig.site.shareTitle,
          text: profileConfig.site.shareText,
          url: shareUrl,
        })
        return
      } catch (error) {
        if (error?.name === 'AbortError') return
      }
    }

    const ok = await copyToClipboard(shareUrl)
    if (ok) {
      showToast('Profile link copied to clipboard')
    } else {
      showToast('Share link ready in QR modal', 'info')
      setQrOpen(true)
    }
  }

  const handleCopyProfileUrl = async () => {
    const ok = await copyToClipboard(shareUrl)
    if (ok) {
      showToast('Profile link copied to clipboard')
    }
  }

  const handleDownloadContact = () => {
    downloadVCard(profileConfig)
    showToast('Contact card saved')
  }

  const handleUnconfiguredClick = (item) => {
    showToast(`${item.title} link coming soon`, 'info')
  }

  const handleToggleResources = () => {
    setResourcesOpen((prev) => {
      const next = !prev
      if (next) {
        setTimeout(() => {
          resourcesAnchorRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'nearest',
          })
        }, 120)
      }
      return next
    })
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen min-h-[100dvh] w-full overflow-x-hidden">
        {/* Seamless Animated Gradient & Soft Ambient Pastel/Emerald Blobs */}
        <div
          className="animated-mint-bg pointer-events-none fixed inset-0 -z-10 overflow-hidden"
          aria-hidden="true"
        >
          <div className="ambient-blob absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#34866B]/14 blur-3xl dark:bg-[#34866B]/22 sm:h-96 sm:w-96" />
          <div className="ambient-blob-delayed absolute top-1/3 -right-28 h-80 w-80 rounded-full bg-[#8AD1B5]/24 blur-3xl dark:bg-[#133A2C]/45 sm:h-[420px] sm:w-[420px]" />
          <div className="ambient-blob absolute -bottom-28 left-1/4 h-72 w-72 rounded-full bg-[#34866B]/12 blur-3xl dark:bg-[#45B08C]/14" />
        </div>

        {/* Floating Sun/Moon Theme Switcher */}
        <ThemeToggle theme={theme} onToggle={handleToggleTheme} />

        {/* Centered Mobile-First Container (540px max desktop width) */}
        <main className="safe-container mx-auto flex min-h-screen min-h-[100dvh] w-full max-w-[540px] flex-col justify-between pt-14 sm:pt-16">
          <div>
            <ProfileSection
              person={profileConfig.person}
              copiedEmail={copiedEmail}
              onCopyEmail={handleCopyEmail}
            />

            {/* Social Link Cards */}
            <section
              aria-label="Connect and explore links"
              className="mt-7 space-y-3.5"
            >
              {profileConfig.links.map((item, index) => (
                <div
                  key={item.id}
                  ref={item.action === 'resources' ? resourcesAnchorRef : null}
                >
                  <LinkCard
                    item={item}
                    index={index}
                    email={profileConfig.person.email}
                    resourcesOpen={resourcesOpen}
                    onToggleResources={handleToggleResources}
                    onUnconfiguredClick={handleUnconfiguredClick}
                  />
                  {item.action === 'resources' && (
                    <ResourcesSection
                      resources={profileConfig.resources}
                      isOpen={resourcesOpen}
                    />
                  )}
                </div>
              ))}
            </section>

            {/* Quick Utility Actions Moved Below Social Link Cards */}
            <section
              aria-label="Profile quick actions"
              className="mt-6 flex flex-wrap items-center justify-center gap-2.5"
            >
              <button
                type="button"
                onClick={handleShare}
                className="glass-surface glass-surface-interactive inline-flex min-h-[44px] flex-1 basis-[104px] cursor-pointer items-center justify-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-semibold text-[var(--text-primary)] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <Share2
                  className="h-4 w-4 shrink-0 text-[var(--accent)]"
                  aria-hidden="true"
                />
                <span className="whitespace-nowrap">Share</span>
              </button>

              <button
                type="button"
                onClick={() => setQrOpen(true)}
                className="glass-surface glass-surface-interactive inline-flex min-h-[44px] flex-1 basis-[104px] cursor-pointer items-center justify-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-semibold text-[var(--text-primary)] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <QrCode
                  className="h-4 w-4 shrink-0 text-[var(--accent)]"
                  aria-hidden="true"
                />
                <span className="whitespace-nowrap">QR Code</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadContact}
                className="glass-surface glass-surface-interactive inline-flex min-h-[44px] flex-1 basis-[112px] cursor-pointer items-center justify-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-semibold text-[var(--text-primary)] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <Download
                  className="h-4 w-4 shrink-0 text-[var(--accent)]"
                  aria-hidden="true"
                />
                <span className="whitespace-nowrap">Save Card</span>
              </button>
            </section>
          </div>

          <Footer
            links={profileConfig.links}
            email={profileConfig.person.email}
            footerText={profileConfig.footer.text}
            onUnconfiguredClick={handleUnconfiguredClick}
          />
        </main>

        <QrModal
          isOpen={qrOpen}
          onClose={() => setQrOpen(false)}
          url={shareUrl}
          personName={profileConfig.person.name}
          onCopyUrl={handleCopyProfileUrl}
        />

        <Toast toast={toast} />
      </div>
    </MotionConfig>
  )
}

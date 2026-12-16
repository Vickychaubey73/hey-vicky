import { useEffect, useRef } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { QRCodeCanvas } from 'qrcode.react'
import { Copy, Download, X } from 'lucide-react'

export function QrModal({ isOpen, onClose, url, personName, onCopyUrl }) {
  const shouldReduceMotion = useReducedMotion()
  const qrWrapperRef = useRef(null)
  const closeBtnRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return
    closeBtnRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  const handleDownloadQr = () => {
    const canvas = qrWrapperRef.current?.querySelector('canvas')
    if (!canvas) return
    const dataUrl = canvas.toDataURL('image/png')
    const link = document.createElement('a')
    link.href = dataUrl
    link.download = `${personName.toLowerCase().replace(/\s+/g, '-')}-qr.png`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#09120F]/50 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="qr-modal-title"
        >
          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.94, y: 12 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.94, y: 12 }
            }
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-surface relative w-full max-w-[360px] rounded-[28px] p-6 text-center shadow-2xl"
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close QR code modal"
              className="absolute top-4 right-4 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-[var(--text-secondary)] transition-colors hover:bg-[var(--accent-soft)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <h2
              id="qr-modal-title"
              className="text-lg font-bold text-[var(--text-primary)]"
            >
              Scan to Connect
            </h2>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Share {personName}&apos;s profile link instantly
            </p>

            <div
              ref={qrWrapperRef}
              className="mx-auto mt-5 inline-flex rounded-2xl bg-white p-4 shadow-sm ring-1 ring-[#C3DED0]"
            >
              <QRCodeCanvas
                value={url}
                size={188}
                bgColor="#FFFFFF"
                fgColor="#193B30"
                level="M"
              />
            </div>

            <p className="mt-3 truncate rounded-full bg-[var(--accent-soft)] px-3 py-1.5 text-[11px] font-medium text-[var(--text-primary)]">
              {url}
            </p>

            <div className="mt-4 flex gap-2.5">
              <button
                type="button"
                onClick={onCopyUrl}
                className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[var(--card-border)] bg-white/60 px-3 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] dark:bg-white/10 dark:hover:bg-white/15"
              >
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy Link</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadQr}
                className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[var(--accent)] px-3 py-2 text-xs font-semibold text-white transition hover:opacity-92 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Save QR</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

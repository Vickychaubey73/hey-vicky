import { motion, useReducedMotion } from 'framer-motion'
import { Check, Copy, Mail } from 'lucide-react'

export function ProfileSection({ person, copiedEmail, onCopyEmail }) {
  const shouldReduceMotion = useReducedMotion()
  const hasEmail = Boolean(person.email && person.email.trim())

  return (
    <motion.header
      initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center text-center"
    >
      {/* Circular Avatar (140px mobile, 150px desktop) with Improved Emerald Border & Subtle Shadow */}
      <div className="relative mb-6">
        <div
          className="relative flex h-[140px] w-[140px] items-center justify-center rounded-full p-[4px] shadow-[0_18px_42px_-10px_rgba(52,134,107,0.36)] dark:shadow-[0_20px_48px_-10px_rgba(16,185,129,0.22)] sm:h-[150px] sm:w-[150px]"
        >
          {/* Animated Emerald Gradient Ring */}
          <div
            className="avatar-ring-spin absolute inset-0 rounded-full"
            style={{
              background:
                'conic-gradient(from 0deg, #34866B, #9BE4C8, #1F5B47, #5CC9A1, #34866B)',
            }}
            aria-hidden="true"
          />
          <div className="relative z-10 h-full w-full overflow-hidden rounded-full bg-[#E7F3ED] p-[3.5px] ring-1 ring-white/60 dark:bg-[#081611] dark:ring-emerald-400/20">
            <img
              src={person.avatar}
              alt={person.avatarAlt}
              onError={(e) => {
                if (
                  person.fallbackAvatar &&
                  !e.currentTarget.src.endsWith(person.fallbackAvatar)
                ) {
                  e.currentTarget.src = person.fallbackAvatar
                }
              }}
              className="aspect-square h-full w-full rounded-full object-cover object-[52%_8%]"
              loading="eager"
              decoding="async"
            />
          </div>
        </div>

        {/* Small Green Decorative Status Indicator */}
        <span
          className="absolute right-2 bottom-2 z-20 flex h-5 w-5 items-center justify-center rounded-full bg-[#E7F3ED] shadow-sm ring-1 ring-[#34866B]/20 dark:bg-[#0B1D16] dark:ring-emerald-400/25 sm:right-2.5 sm:bottom-2.5"
          title={person.statusLabel}
          aria-label={person.statusLabel}
        >
          <span className="relative flex h-3 w-3">
            {!shouldReduceMotion && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#34866B] opacity-55 dark:bg-[#45B08C]" />
            )}
            <span className="relative inline-flex h-3 w-3 rounded-full bg-[#34866B] dark:bg-[#45B08C]" />
          </span>
        </span>
      </div>

      {/* Name (30–32px) — Clean without decorative sparkle */}
      <h1 className="px-2 text-[30px] leading-tight font-extrabold tracking-[-0.025em] text-[var(--text-primary)] sm:text-[32px]">
        {person.name}
      </h1>

      {/* Profession */}
      <p className="mt-1.5 text-[15px] font-semibold tracking-wide text-[var(--accent)] sm:text-base">
        {person.profession}
      </p>

      {/* Tagline */}
      <p className="mt-2 max-w-[36ch] text-[14px] leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
        {person.tagline}
      </p>

      {/* Simplified Email Row with Small Elegant Copy Button */}
      <div className="mt-4 flex justify-center">
        <div className="glass-pill inline-flex min-h-[44px] max-w-full items-center gap-2 rounded-full py-1 pr-1.5 pl-3.5 shadow-sm">
          <Mail
            className="h-4 w-4 shrink-0 text-[var(--accent)]"
            aria-hidden="true"
          />
          <span
            className={`truncate text-[13px] font-medium ${
              hasEmail
                ? 'text-[var(--text-primary)]'
                : 'text-[var(--text-secondary)]'
            }`}
          >
            {hasEmail ? person.email : 'Email not configured yet'}
          </span>

          <button
            type="button"
            onClick={onCopyEmail}
            aria-label={
              hasEmail
                ? `Copy email address ${person.email}`
                : 'Email address not yet configured'
            }
            title="Copy email"
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center gap-1 rounded-full bg-[var(--accent-soft)] px-3 text-xs font-semibold text-[var(--accent)] transition-colors hover:bg-[var(--accent)] hover:text-white active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            {copiedEmail ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>
    </motion.header>
  )
}

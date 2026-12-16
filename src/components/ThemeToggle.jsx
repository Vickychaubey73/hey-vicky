import { motion, useReducedMotion } from 'framer-motion'
import { Moon, Sun } from 'lucide-react'

export function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === 'dark'
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to pastel mint light mode' : 'Switch to deep emerald dark mode'}
      title={isDark ? 'Light mode' : 'Dark mode'}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
      whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
      className="glass-surface glass-surface-interactive fixed top-4 right-4 z-40 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] sm:top-6 sm:right-6"
    >
      <motion.span
        key={theme}
        initial={shouldReduceMotion ? false : { rotate: -35, opacity: 0, scale: 0.7 }}
        animate={{ rotate: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 0.25 }}
        className="flex items-center justify-center"
      >
        {isDark ? (
          <Sun className="h-5 w-5 text-amber-300" aria-hidden="true" />
        ) : (
          <Moon className="h-5 w-5 text-[#193B30]" aria-hidden="true" />
        )}
      </motion.span>
    </motion.button>
  )
}

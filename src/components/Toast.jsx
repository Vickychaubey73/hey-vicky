import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check, Info } from 'lucide-react'

export function Toast({ toast }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-4"
      aria-live="polite"
      aria-atomic="true"
    >
      <AnimatePresence mode="wait">
        {toast && (
          <motion.div
            key={toast.id}
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="glass-surface pointer-events-auto flex max-w-[92vw] items-center gap-2.5 rounded-2xl px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] shadow-lg sm:rounded-full"
          >
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-white">
              {toast.type === 'info' ? (
                <Info className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </span>
            <span className="leading-snug">{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

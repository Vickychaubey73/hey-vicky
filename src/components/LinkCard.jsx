import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { BrandIcon } from './BrandIcon'

export function LinkCard({
  item,
  index,
  email,
  resourcesOpen,
  onToggleResources,
  onUnconfiguredClick,
}) {
  const shouldReduceMotion = useReducedMotion()
  const resolvedUrl =
    item.type === 'email'
      ? email
        ? `mailto:${email}`
        : ''
      : item.url || ''

  const isResourcesCard = item.action === 'resources'
  const isConfigured = isResourcesCard || Boolean(resolvedUrl)

  const motionProps = {
    initial: shouldReduceMotion ? false : { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: 0.34,
      delay: shouldReduceMotion ? 0 : 0.06 + index * 0.04,
      ease: [0.22, 1, 0.36, 1],
    },
    whileHover: shouldReduceMotion ? undefined : { y: -2, scale: 1.006 },
    whileTap: shouldReduceMotion ? undefined : { scale: 0.985 },
  }

  const cardInner = (
    <div className="flex w-full items-center justify-between gap-4">
      <div className="flex min-w-0 items-center gap-4">
        <BrandIcon type={item.type} />
        <div className="min-w-0 text-left">
          <span className="block text-[17px] leading-snug font-semibold tracking-[-0.01em] text-[var(--text-primary)] sm:text-[18px]">
            {item.title}
          </span>
          <p className="mt-0.5 text-[14px] leading-snug text-[var(--text-secondary)]">
            {item.subtitle}
          </p>
        </div>
      </div>

      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-200 ${
          isConfigured
            ? 'text-[var(--text-secondary)] group-hover:translate-x-0.5 group-hover:bg-[var(--accent-soft)] group-hover:text-[var(--accent)]'
            : 'text-[var(--text-secondary)] opacity-55 group-hover:opacity-80'
        }`}
        aria-hidden="true"
      >
        {isResourcesCard ? (
          <ChevronDown
            className={`h-[18px] w-[18px] transition-transform duration-200 ${
              resourcesOpen ? 'rotate-180 text-[var(--accent)]' : ''
            }`}
          />
        ) : (
          <ArrowRight className="h-[18px] w-[18px]" />
        )}
      </span>
    </div>
  )

  const sharedClasses =
    'group glass-surface glass-surface-interactive flex min-h-[88px] w-full cursor-pointer items-center rounded-[22px] px-4 py-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] sm:min-h-[92px] sm:px-5 sm:py-4'

  if (isResourcesCard) {
    return (
      <motion.button
        type="button"
        {...motionProps}
        onClick={onToggleResources}
        aria-expanded={resourcesOpen}
        aria-controls="free-resources-panel"
        className={sharedClasses}
      >
        {cardInner}
      </motion.button>
    )
  }

  if (!isConfigured) {
    return (
      <motion.button
        type="button"
        {...motionProps}
        onClick={() => onUnconfiguredClick(item)}
        aria-label={`${item.title} — ${item.subtitle}`}
        className={sharedClasses}
      >
        {cardInner}
      </motion.button>
    )
  }

  const isMailto = resolvedUrl.startsWith('mailto:')

  return (
    <motion.a
      {...motionProps}
      href={resolvedUrl}
      target={isMailto ? undefined : '_blank'}
      rel={isMailto ? undefined : 'noopener noreferrer'}
      aria-label={`${item.title} — ${item.subtitle}`}
      className={sharedClasses}
    >
      {cardInner}
    </motion.a>
  )
}

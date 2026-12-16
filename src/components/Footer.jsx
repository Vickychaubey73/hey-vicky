import { BrandIcon } from './BrandIcon'

export function Footer({ links, email, footerText, onUnconfiguredClick }) {
  const socialLinks = links.filter((item) => item.action !== 'resources')

  return (
    <footer className="mt-8 flex flex-col items-center gap-4 pb-2 text-center">
      <nav
        aria-label="Footer social links"
        className="flex flex-wrap items-center justify-center gap-2.5"
      >
        {socialLinks.map((item) => {
          const resolvedUrl =
            item.type === 'email'
              ? email
                ? `mailto:${email}`
                : ''
              : item.url || ''

          const baseCircleClass =
            'glass-surface glass-surface-interactive flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-[var(--text-primary)] transition-transform hover:-translate-y-0.5 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]'

          if (!resolvedUrl) {
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onUnconfiguredClick(item)}
                aria-label={`${item.title} (coming soon)`}
                title={`${item.title} (coming soon)`}
                className={`${baseCircleClass} opacity-70`}
              >
                <BrandIcon type={item.type} size="sm" />
              </button>
            )
          }

          const isMailto = resolvedUrl.startsWith('mailto:')

          return (
            <a
              key={item.id}
              href={resolvedUrl}
              target={isMailto ? undefined : '_blank'}
              rel={isMailto ? undefined : 'noopener noreferrer'}
              aria-label={item.title}
              title={item.title}
              className={baseCircleClass}
            >
              <BrandIcon type={item.type} size="sm" />
            </a>
          )
        })}
      </nav>

      <p className="text-xs font-medium text-[var(--text-secondary)]">
        {footerText}
      </p>
    </footer>
  )
}

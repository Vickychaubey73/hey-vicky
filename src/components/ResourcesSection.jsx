import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, FolderOpen } from 'lucide-react'

export function ResourcesSection({ resources, isOpen }) {
  const [activeCategory, setActiveCategory] = useState(
    resources.categories[0] || 'All'
  )
  const shouldReduceMotion = useReducedMotion()

  const filteredItems =
    activeCategory === 'All'
      ? resources.items
      : resources.items.filter((item) => item.category === activeCategory)

  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.section
          id="free-resources-panel"
          aria-label={resources.heading}
          initial={
            shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0, y: -6 }
          }
          animate={
            shouldReduceMotion
              ? { opacity: 1 }
              : { opacity: 1, height: 'auto', y: 0 }
          }
          exit={
            shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0, y: -6 }
          }
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden"
        >
          <div className="glass-surface mt-3 rounded-[22px] p-4 sm:p-5">
            <div className="mb-3.5 text-left">
              <h2 className="text-sm font-bold text-[var(--text-primary)] sm:text-[0.95rem]">
                {resources.heading}
              </h2>
              <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                {resources.subheading}
              </p>
            </div>

            {/* Category Filter Pills */}
            <div
              className="mb-4 flex flex-wrap gap-1.5"
              role="tablist"
              aria-label="Resource categories"
            >
              {resources.categories.map((category) => {
                const selected = activeCategory === category
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveCategory(category)}
                    className={`min-h-[44px] cursor-pointer rounded-full px-3.5 py-2 text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                      selected
                        ? 'bg-[var(--accent)] text-white shadow-sm'
                        : 'bg-[var(--accent-soft)] text-[var(--text-primary)] hover:opacity-85'
                    }`}
                  >
                    {category}
                  </button>
                )
              })}
            </div>

            {/* Resource Cards */}
            {filteredItems.length > 0 ? (
              <div className="space-y-2.5">
                {filteredItems.map((resource) => (
                  <a
                    key={resource.id}
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-[56px] items-center justify-between gap-3 rounded-2xl border border-[var(--card-border)] bg-white/45 px-3.5 py-3 text-left transition-all hover:bg-white/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] dark:bg-white/5 dark:hover:bg-white/10"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-semibold text-[var(--text-primary)]">
                          {resource.title}
                        </span>
                        {resource.badge && (
                          <span className="rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-[10px] font-semibold text-[var(--accent)]">
                            {resource.badge}
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {resource.description}
                      </p>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[var(--text-secondary)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--card-border)] px-4 py-6 text-center">
                <FolderOpen
                  className="mb-2 h-5 w-5 text-[var(--text-secondary)]"
                  aria-hidden="true"
                />
                <p className="text-xs font-medium text-[var(--text-secondary)]">
                  No links added in &ldquo;{activeCategory}&rdquo; yet.
                </p>
                <p className="mt-1 text-[11px] text-[var(--text-secondary)] opacity-80">
                  Add resources in src/config/profile.js when ready.
                </p>
              </div>
            )}
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  )
}

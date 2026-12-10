import React, { useEffect, useState } from 'react'

const DEFAULT_SECTIONS = [
  { id: 'top', label: 'መግቢያ' },
  { id: 'news', label: 'ዜናዎች' },
  { id: 'highlights', label: 'ተወዳጅ' },
  { id: 'subscribe', label: 'ይከታተሉ' },
]

const SectionDots = ({ sections = DEFAULT_SECTIONS }) => {
  const [activeId, setActiveId] = useState(sections[0]?.id || 'top')

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY + window.innerHeight * 0.35
      let current = sections[0]?.id || 'top'
      for (const sec of sections) {
        const el = document.getElementById(sec.id)
        if (el && el.offsetTop <= scrollY) {
          current = sec.id
        }
      }
      setActiveId(current)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [sections])

  return (
    <nav
      aria-label="Section navigation"
      className="hidden lg:flex fixed left-6 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-3.5"
    >
      {sections.map((sec) => {
        const isActive = activeId === sec.id
        return (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            aria-label={sec.label}
            className="group relative flex items-center justify-center p-1"
          >
            <span
              className={`block rounded-full transition-all duration-200 ${
                isActive
                  ? 'w-2 h-2 bg-[var(--text-primary)] scale-110'
                  : 'w-1.5 h-1.5 bg-[var(--text-secondary)]/35 group-hover:bg-[var(--text-secondary)]/80'
              }`}
            />
            <span className="pointer-events-none absolute left-6 px-2 py-0.5 rounded text-[11px] font-mono-code bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-primary)] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all whitespace-nowrap shadow-sm">
              {sec.label}
            </span>
          </a>
        )
      })}
    </nav>
  )
}

export default SectionDots

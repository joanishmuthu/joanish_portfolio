import { useState } from 'react'
import { profile, nav } from '../data/portfolio.js'

const dotColor = {
  raspberry: 'bg-raspberry',
  gold: 'bg-gold',
  volt: 'bg-volt',
  mint: 'bg-mint',
}

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink bg-paper/95 backdrop-blur">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <a href="#top" className="font-display font-bold text-lg tracking-tight">
            {profile.name.split(' ')[0]}<span className="text-raspberry">.</span>dev
          </a>

          {/* Desktop nav: tabs */}
          <nav className="hidden md:flex items-center gap-1 font-mono text-sm">
            {nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="group flex items-center gap-2 px-4 py-2 border border-transparent hover:border-ink rounded-t-md transition-colors"
              >
                <span className={`h-2 w-2 rounded-full ${dotColor[item.accent]}`} aria-hidden="true" />
                {item.label}
              </a>
            ))}
          </nav>

          {/* Mobile toggle */}
          <button
            className="md:hidden font-mono text-sm border-2 border-ink px-3 py-1.5 rounded"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Toggle navigation menu"
          >
            {open ? 'close' : 'menu'}
          </button>
        </div>

        {open && (
          <nav className="md:hidden flex flex-col gap-1 pb-4 font-mono text-sm">
            {nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="flex items-center gap-2 px-2 py-2"
                onClick={() => setOpen(false)}
              >
                <span className={`h-2 w-2 rounded-full ${dotColor[item.accent]}`} aria-hidden="true" />
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  )
}

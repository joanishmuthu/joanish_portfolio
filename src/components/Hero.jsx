import { useEffect, useState } from 'react'
import { profile } from '../data/portfolio.js'

function useTypewriter(words, { typeSpeed = 55, deleteSpeed = 30, pause = 1400 } = {}) {
  const [text, setText] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      setText(words[0])
      return
    }

    const current = words[wordIndex % words.length]
    let timeout

    if (!deleting && text.length < current.length) {
      timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), typeSpeed)
    } else if (!deleting && text.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), deleteSpeed)
    } else if (deleting && text.length === 0) {
      setDeleting(false)
      setWordIndex((i) => i + 1)
    }

    return () => clearTimeout(timeout)
  }, [text, deleting, wordIndex, words, typeSpeed, deleteSpeed, pause])

  return text
}

export default function Hero() {
  const typed = useTypewriter(profile.roles)

  return (
    <section id="top" className="relative overflow-hidden border-b-2 border-ink">
      {/* color-blocked backdrop */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-gold/40 blur-2xl" />
        <div className="absolute top-40 -left-16 h-72 w-72 rounded-full bg-volt/30 blur-2xl" />
      </div>

      <div className="max-w-6xl mx-auto px-6 pt-20 pb-24 md:pt-28 md:pb-32">
        <h1 className="font-display font-bold leading-[0.95] tracking-tight text-5xl sm:text-6xl md:text-7xl">
          {profile.name}
        </h1>

        <p className="mt-6 font-mono text-lg sm:text-xl text-ink/80 h-8">
          {'> '}
          {typed}
          <span className="inline-block w-2 bg-ink ml-0.5 animate-blink align-middle h-5" aria-hidden="true" />
        </p>

        <p className="mt-6 max-w-xl text-base sm:text-lg text-ink/70">{profile.tagline}</p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="font-mono text-sm px-6 py-3 bg-ink text-paper rounded-md border-2 border-ink hover:bg-paper hover:text-ink transition-colors"
          >
            view projects
          </a>
          <a
            href="#contact"
            className="font-mono text-sm px-6 py-3 rounded-md border-2 border-ink hover:bg-ink hover:text-paper transition-colors"
          >
            get in touch
          </a>
        </div>

        <p className="mt-12 font-mono text-xs text-ink/50">
          currently exploring: <span className="text-ink/80">{profile.currentlyExploring}</span>
        </p>
      </div>
    </section>
  )
}

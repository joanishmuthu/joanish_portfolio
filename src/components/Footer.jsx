import { profile } from '../data/portfolio.js'

export default function Footer() {
  const github = profile.socials.find((s) => s.label === 'GitHub')

  return (
    <footer className="py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-xs text-ink/50">
        <p>© {new Date().getFullYear()} {profile.name}. Built with React &amp; Tailwind.</p>
        {github && (
          <p>
            view source on{' '}
            <a href={github.url} className="underline" target="_blank" rel="noreferrer noopener">
              GitHub
            </a>
          </p>
        )}
      </div>
    </footer>
  )
}

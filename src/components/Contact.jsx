import { profile } from '../data/portfolio.js'

export default function Contact() {
  return (
    <section id="contact" className="border-b-2 border-ink bg-raspberry text-paper">
      <div className="max-w-6xl mx-auto px-6 py-24 text-center">
        <p className="font-mono text-sm text-paper/80 mb-4">06 · say hello</p>
        <h2 className="font-display font-bold text-4xl sm:text-5xl tracking-tight mb-6">
          Let's build something.
        </h2>
        <p className="max-w-xl mx-auto text-paper/90 mb-10">
          Have a project in mind, an opening on your team, or just want to talk shop? My inbox is open.
        </p>

        <a
          href={`mailto:${profile.email}`}
          className="inline-block font-mono text-sm px-8 py-4 bg-paper text-ink rounded-md border-2 border-ink hover:bg-ink hover:text-paper hover:border-paper transition-colors"
        >
          {profile.email}
        </a>

        <p className="mt-6 font-mono text-sm text-paper/80">
          {profile.phone} · {profile.location}
        </p>

        <div className="mt-8 flex justify-center gap-6 font-mono text-sm">
          {profile.socials.map((s) => (
            <a key={s.label} href={s.url} target="_blank" rel="noreferrer noopener" className="underline underline-offset-4 hover:opacity-80">
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

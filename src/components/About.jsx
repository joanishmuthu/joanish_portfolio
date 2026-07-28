import { about } from '../data/portfolio.js'

export default function About() {
  return (
    <section id="about" className="border-b-2 border-ink">
      <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-5 gap-12">
        <div className="md:col-span-2">
          <p className="font-mono text-sm text-ink/50 mb-2">01</p>
          <h2 className="font-display font-bold text-3xl tracking-tight mb-6">About</h2>
          <div className="relative inline-block">
            <div className="absolute -inset-2 border-2 border-raspberry rounded-lg -z-10" aria-hidden="true" />
            <img
              src={`${import.meta.env.BASE_URL}images/profile-photo.jpg`}
              alt="Joanish Muthu"
              className="w-full max-w-sm rounded-lg border-2 border-ink object-cover aspect-[4/5]"
            />
          </div>
        </div>

        <div className="md:col-span-3">
          {about.paragraphs.map((p, i) => (
            <p key={i} className="text-lg leading-relaxed text-ink/80 mb-5 max-w-2xl">
              {p}
            </p>
          ))}

          <dl className="mt-10 grid grid-cols-2 gap-4">
            {about.facts.map((fact, i) => (
              <div key={i} className="border-2 border-ink rounded-md p-4">
                <dt className="font-mono text-xs uppercase tracking-wide text-ink/50">{fact.label}</dt>
                <dd className="mt-1 font-display font-semibold text-base">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

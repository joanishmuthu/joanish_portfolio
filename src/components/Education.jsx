import { education, achievements, publications } from '../data/portfolio.js'

export default function Education() {
  return (
    <section id="education" className="border-b-2 border-ink bg-ink text-paper">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex items-baseline gap-3 mb-12">
          <p className="font-mono text-sm text-paper/50">05</p>
          <h2 className="font-display font-bold text-3xl tracking-tight">Education</h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 mb-16">
          {education.map((ed) => (
            <div key={ed.school} className="border-2 border-paper/30 rounded-lg p-6">
              <p className="font-mono text-xs text-paper/50 mb-2">{ed.period}</p>
              <h3 className="font-display font-bold text-lg">{ed.school}</h3>
              <p className="mt-1 text-paper/80">{ed.degree}</p>
              <p className="mt-2 font-mono text-xs text-gold">{ed.detail}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-12">
          <div>
            <h3 className="font-mono text-sm uppercase tracking-wide text-paper/60 mb-4">Achievements</h3>
            <ul className="flex flex-col gap-3">
              {achievements.map((item) => (
                <li key={item} className="flex gap-3 text-paper/85">
                  <span className="text-mint shrink-0" aria-hidden="true">▪</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-sm uppercase tracking-wide text-paper/60 mb-4">Publications</h3>
            <ul className="flex flex-col gap-3">
              {publications.map((item) => (
                <li key={item} className="flex gap-3 text-paper/85">
                  <span className="text-volt shrink-0" aria-hidden="true">▪</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

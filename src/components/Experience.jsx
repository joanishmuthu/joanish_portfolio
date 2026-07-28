import { experience } from '../data/portfolio.js'

export default function Experience() {
  return (
    <section id="experience" className="border-b-2 border-ink">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex items-baseline gap-3 mb-12">
          <p className="font-mono text-sm text-ink/50">03</p>
          <h2 className="font-display font-bold text-3xl tracking-tight">Experience</h2>
        </div>

        <ol className="relative border-l-2 border-ink/20 pl-8 flex flex-col gap-14">
          {experience.map((job, i) => (
            <li key={i} className="relative">
              <span
                className="absolute -left-[41px] top-1 h-4 w-4 rounded-full bg-ink border-4 border-paper"
                aria-hidden="true"
              />
              <p className="font-mono text-xs text-ink/50 mb-1">{job.period}</p>
              <h3 className="font-display font-bold text-xl">
                {job.role} <span className="text-ink/50 font-body font-normal">· {job.org}</span>
              </h3>
              <ul className="mt-3 flex flex-col gap-2 max-w-2xl">
                {job.bullets.map((bullet, j) => (
                  <li key={j} className="flex gap-3 text-ink/70 leading-relaxed">
                    <span className="text-raspberry mt-1.5 shrink-0" aria-hidden="true">▪</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

import { skills } from '../data/portfolio.js'

const accentClasses = {
  raspberry: 'border-raspberry text-raspberry',
  gold: 'border-gold text-gold',
  volt: 'border-volt text-volt',
  mint: 'border-mint text-mint',
}

const accentBg = {
  raspberry: 'bg-raspberry',
  gold: 'bg-gold',
  volt: 'bg-volt',
  mint: 'bg-mint',
}

export default function Skills() {
  return (
    <section id="skills" className="border-b-2 border-ink bg-ink text-paper">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex items-baseline gap-3 mb-12">
          <p className="font-mono text-sm text-paper/50">02</p>
          <h2 className="font-display font-bold text-3xl tracking-tight">Skills</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((group) => (
            <div key={group.category}>
              <div className="flex items-center gap-2 mb-4">
                <span className={`h-2 w-2 rounded-full ${accentBg[group.accent]}`} aria-hidden="true" />
                <h3 className="font-mono text-sm uppercase tracking-wide text-paper/70">{group.category}</h3>
              </div>
              <ul className="flex flex-col gap-2">
                {group.items.map((item) => (
                  <li key={item}>
                    <span
                      className={`inline-block w-full rounded-md border-2 px-3 py-2 font-display text-sm bg-paper/5 ${accentClasses[group.accent]}`}
                    >
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

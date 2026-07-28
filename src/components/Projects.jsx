import { workProjects, personalProjects } from '../data/portfolio.js'
import ProjectCard from './ProjectCard.jsx'

const accents = ['raspberry', 'volt', 'mint', 'gold']

export default function Projects() {
  return (
    <section id="projects" className="border-b-2 border-ink">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex items-baseline gap-3 mb-12">
          <p className="font-mono text-sm text-ink/50">04</p>
          <h2 className="font-display font-bold text-3xl tracking-tight">Projects</h2>
        </div>

        <h3 className="font-mono text-sm uppercase tracking-wide text-ink/50 mb-6">Work</h3>
        <div className="grid sm:grid-cols-2 gap-6 mb-16">
          {workProjects.map((project, i) => (
            <ProjectCard key={project.title} project={project} accent={accents[i % accents.length]} />
          ))}
        </div>

        <h3 className="font-mono text-sm uppercase tracking-wide text-ink/50 mb-6">Personal</h3>
        <div className="grid sm:grid-cols-2 gap-6">
          {personalProjects.map((project, i) => (
            <ProjectCard key={project.title} project={project} accent={accents[i % accents.length]} />
          ))}
        </div>
      </div>
    </section>
  )
}

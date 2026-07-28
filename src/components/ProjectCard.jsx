const accentBg = {
  raspberry: 'bg-raspberry',
  gold: 'bg-gold',
  volt: 'bg-volt',
  mint: 'bg-mint',
}

export default function ProjectCard({ project, accent }) {
  return (
    <article className="border-2 border-ink rounded-lg overflow-hidden flex flex-col hover:-translate-y-1 transition-transform">
      <div className={`h-2 ${accentBg[accent]}`} aria-hidden="true" />
      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-display font-bold text-xl mb-2">{project.title}</h3>
        <p className="text-ink/70 text-sm leading-relaxed flex-1">{project.description}</p>

        <ul className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li key={tag} className="font-mono text-xs border border-ink/30 rounded px-2 py-1 text-ink/60">
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex gap-4 font-mono text-sm">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="underline decoration-2 underline-offset-4 hover:text-raspberry"
            >
              code
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="underline decoration-2 underline-offset-4 hover:text-raspberry"
            >
              live demo
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

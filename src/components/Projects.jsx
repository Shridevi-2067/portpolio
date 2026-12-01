import { Github, ExternalLink, FolderCode, FolderPlus } from 'lucide-react'
import { projects } from '../data.js'
import { useScrollAnimation } from '../hooks/useScrollAnimation.js'

function ProjectCard({ project }) {
  const isPlaceholder = project.status === 'placeholder'

  return (
    <div
      className={`card flex flex-col gap-4 group relative overflow-hidden transition-all duration-500
        ${isPlaceholder ? 'opacity-60 hover:opacity-85' : ''}`}
    >
      {/* Top accent bar on hover */}
      <div
        className="absolute top-0 inset-x-0 h-0.5 gradient-bg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      />

      {/* Card top row */}
      <div className="flex items-center justify-between">
        <div className="w-11 h-11 rounded-xl flex items-center justify-center
          bg-purple-500/10 border border-purple-500/20 text-purple-400">
          {isPlaceholder ? <FolderPlus size={19} /> : <FolderCode size={19} />}
        </div>

        {!isPlaceholder && (
          <div className="flex gap-2">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-lg glass text-slate-500
                  hover:text-purple-400 hover:border-purple-500/40 transition-all duration-200"
                aria-label="GitHub repository"
              >
                <Github size={15} />
              </a>
            )}
            {project.live && project.live !== '#' && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-lg glass text-slate-500
                  hover:text-blue-400 hover:border-blue-500/40 transition-all duration-200"
                aria-label="Live demo"
              >
                <ExternalLink size={15} />
              </a>
            )}
          </div>
        )}
      </div>

      {/* Title & description */}
      <div className="flex-1">
        <h3 className={`font-bold mb-2 ${isPlaceholder ? 'text-slate-400' : 'text-white'}`}>
          {project.title}
        </h3>
        <p className="text-slate-500 text-sm leading-relaxed">{project.description}</p>
      </div>

      {/* Tech tags */}
      <div className="flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <span
            key={t}
            className="text-xs font-mono font-medium px-2.5 py-1 rounded-full
              bg-blue-500/10 border border-blue-500/20 text-blue-400"
          >
            {t}
          </span>
        ))}
      </div>

      {/* Placeholder GitHub CTA */}
      {isPlaceholder && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary text-xs py-2 px-4 self-start mt-auto"
        >
          <Github size={13} /> View GitHub
        </a>
      )}
    </div>
  )
}

export default function Projects() {
  const ref = useScrollAnimation()

  return (
    <section id="projects" className="py-28" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16 aos-item">
          <span className="section-tag">What I've Built</span>
          <h2 className="section-title">
            My <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-14 h-0.5 gradient-bg mx-auto rounded-full" />
          <p className="text-slate-500 text-sm mt-4 max-w-md mx-auto">
            Projects are added as they are completed. Check my{' '}
            <a
              href="https://github.com/Shridevi-2067"
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-400 hover:underline"
            >
              GitHub
            </a>{' '}
            for the latest work.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div key={project.id} className="aos-item">
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

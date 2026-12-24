import { projects } from '../data/projects'

function Projects() {
  return (
    <section id="projetos">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Projectos</span>
          <h2>Projectos em destaque.</h2>
          <p>Cada projeto é uma oportunidade de aprender algo novo e entregar valor real.</p>
        </div>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.title}>
              <div className="project-preview" aria-hidden="true">
                <span className="project-number">{String(index + 1).padStart(2, '0')}</span>
                <ProjectIcon />
              </div>
              <div className="project-body">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="project-links">
                  <a className="live" href="#contacto">
                    Ver Demo
                  </a>
                  <a className="code" href="#contacto">
                    GitHub
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18M9 21V9" />
    </svg>
  )
}

export default Projects

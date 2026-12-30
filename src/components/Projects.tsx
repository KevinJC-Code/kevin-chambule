import { projects } from '../data/projects'

function Projects() {
  return (
    <section id="projetos">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Projectos</span>
          <h2>Projectos em destaque.</h2>
          <p>
            Experiência de estágio, trabalho independente e um projecto actualmente em
            planeamento.
          </p>
        </div>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.title}>
              <div className="project-preview">
                <span className="project-number">{String(index + 1).padStart(2, '0')}</span>
                <span className="project-status">{project.status}</span>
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
                  {project.demo && (
                    <a
                      className="live"
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Visitar website
                    </a>
                  )}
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
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18M9 21V9" />
    </svg>
  )
}

export default Projects

import { projects } from '../data/projects'

function Projects() {
  return (
    <section id="projetos">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Projectos realizados</span>
          <h2>Pastas de trabalho, ideias em construção.</h2>
          <p>
            Explora alguns projectos e o trabalho por detrás de cada um.
          </p>
        </div>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <article
              className="project-card"
              key={project.title}
              data-visual={project.visualType}
            >
              <div className="project-folder">
                <div className="folder-tab">
                  <FolderIcon />
                  <span>{project.folderLabel}</span>
                </div>
                <div className="folder-artboard" aria-hidden="true">
                  <div className="folder-grid" />
                  <div className="folder-paper folder-paper-back">
                    <div className="paper-toolbar">
                      <span />
                      <span />
                      <span />
                      <i />
                    </div>
                    <div className="paper-layout">
                      <div className="paper-sidebar">
                        <b />
                        <i />
                        <i />
                        <i />
                        <i />
                      </div>
                      <div className="paper-content">
                        <strong />
                        <span />
                        <span />
                        <div className="paper-widgets">
                          <i />
                          <i />
                          <i />
                        </div>
                        <div className="paper-lines">
                          <i />
                          <i />
                          <i />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="folder-paper folder-paper-front">
                    <ProjectVisualIcon type={project.visualType} />
                    <span>{project.visualTitle}</span>
                    <small>{project.status}</small>
                  </div>
                  <span className="folder-index">{String(index + 1).padStart(2, '0')}</span>
                </div>
                <div className="project-info">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  {'demo' in project && project.demo && (
                    <a
                      className="project-action"
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Visitar website <span aria-hidden="true">↗</span>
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

function FolderIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M10 4H3.5A1.5 1.5 0 0 0 2 5.5v13A1.5 1.5 0 0 0 3.5 20h17a1.5 1.5 0 0 0 1.5-1.5V8a1.5 1.5 0 0 0-1.5-1.5h-9L10 4Z" />
    </svg>
  )
}

function ProjectVisualIcon({ type }: { type: (typeof projects)[number]['visualType'] }) {
  if (type === 'website') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18m-9-9a15 15 0 0 1 0 18m0-18a15 15 0 0 0 0 18" />
      </svg>
    )
  }

  if (type === 'blueprint') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 20V8l8-4 8 4v12M2 20h20M8 20v-6h8v6M8 10h.01M16 10h.01" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M8 4v16m4-11h5m-5 4h5m-5 4h3M5.5 8h.01M5.5 12h.01M5.5 16h.01" />
    </svg>
  )
}

export default Projects

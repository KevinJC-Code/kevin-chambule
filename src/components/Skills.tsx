import { skills } from '../data/skills'

function Skills() {
  return (
    <section className="alt" id="competencias">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Competências</span>
          <h2>Tecnologias e ferramentas.</h2>
          <p>
            Competências desenvolvidas na formação e em projectos práticos. Java e Spring Boot
            encontram-se em aprendizagem.
          </p>
        </div>
        <div className="skills-grid">
          {skills.map((skill) => (
            <article className="skill-card" key={skill.category}>
              <h3>
                <SkillIcon type={skill.icon} />
                {skill.category}
              </h3>
              <div className="tags">
                {skill.technologies.map((technology) => (
                  <span className="tag" key={technology}>
                    {technology}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
        <p className="learning-note">
          <span className="learning-dot" />
          Actualmente a aprofundar testes de software e QA testing.
        </p>
      </div>
    </section>
  )
}

function SkillIcon({ type }: { type: (typeof skills)[number]['icon'] }) {
  const sharedProps = {
    width: 20,
    height: 20,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
  }

  if (type === 'code') {
    return (
      <svg {...sharedProps}>
        <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" />
      </svg>
    )
  }
  if (type === 'mobile') {
    return (
      <svg {...sharedProps}>
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <path d="M12 18h.01" />
      </svg>
    )
  }
  if (type === 'database') {
    return (
      <svg {...sharedProps}>
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
      </svg>
    )
  }
  return (
    <svg {...sharedProps}>
      <path d="m14.7 6.3 1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94L14.7 4.9a1 1 0 0 0 0 1.4Z" />
    </svg>
  )
}

export default Skills

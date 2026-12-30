function About() {
  return (
    <section className="alt" id="sobre">
      <div className="container">
        <div className="about-grid">
          <div className="section-head">
            <span className="eyebrow">Sobre mim</span>
            <h2>Aprender, construir e partilhar conhecimento.</h2>
          </div>
          <div className="about-text">
            <p>
              Sou Kevin Jacob Chambule, finalista do curso de Informática, no minor de Engenharia
              de Desenvolvimento de Sistemas, na Universidade Pedagógica de Maputo. Tenho
              experiência prática no desenvolvimento e teste de websites e aplicações, desde a
              interface até à base de dados.
            </p>
            <p>
              A participação em jornadas científicas e o contacto com outros programadores na
              MozTech ajudaram-me a ganhar experiência a apresentar projectos e a trocar ideias.
              Em 2026, também partilhei conhecimentos de administração de bases de dados através
              de workshops na Xtreme Innovation. Valorizo a resolução de problemas, o trabalho em
              equipa, a proactividade e a aprendizagem contínua.
            </p>
            <div className="about-highlights">
              <Highlight title="Formação" description="4.º ano de Informática na UP-Maputo." icon={<GraduationIcon />} />
              <Highlight title="Idiomas" description="Português fluente · Inglês básico." icon={<LayersIcon />} />
              <Highlight title="Em aprendizagem" description="Testes de software e QA." icon={<ClockIcon />} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Highlight({
  title,
  description,
  icon,
}: {
  title: string
  description: string
  icon: React.ReactNode
}) {
  return (
    <article className="highlight">
      <div className="h-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  )
}

function LayersIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m12 2 10 5-10 5L2 7l10-5Zm-10 10 10 5 10-5M2 17l10 5 10-5" />
    </svg>
  )
}

function GraduationIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m22 10-10-5-10 5 10 5 10-5ZM6 12v5c3 3 9 3 12 0v-5m4-2v6" />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </svg>
  )
}

export default About

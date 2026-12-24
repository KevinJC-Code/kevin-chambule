function About() {
  return (
    <section className="alt" id="sobre">
      <div className="container">
        <div className="about-grid">
          <div className="section-head">
            <span className="eyebrow">Sobre mim</span>
            <h2>Curiosidade por tecnologia, foco em resolver.</h2>
          </div>
          <div className="about-text">
            <p>
              Sou Kevin Chambule, desenvolvedor de software com interesse profundo em construir
              soluções web claras, organizadas e úteis. Gosto de entender o problema antes de
              escrever a primeira linha de código — porque um bom sistema começa por uma boa
              pergunta.
            </p>
            <p>
              Aprendo de forma contínua, com projectos práticos e atenção aos detalhes. Valorizo
              código legível, interfaces acessíveis e colaboração honesta. Estou aberto a
              oportunidades onde possa crescer e contribuir de forma real.
            </p>
            <div className="about-highlights">
              <Highlight title="Áreas de interesse" description="Web, mobile, APIs e UI/UX." icon={<LayersIcon />} />
              <Highlight title="Formação" description="Desenvolvimento de Software." icon={<GraduationIcon />} />
              <Highlight title="Disponibilidade" description="Aberto a projectos e estágios." icon={<ClockIcon />} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Highlight({ title, description, icon }: { title: string; description: string; icon: React.ReactNode }) {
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

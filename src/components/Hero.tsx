import portrait from '../assets/2.jpg'

function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="container">
        <div className="hero-grid">
          <div>
            <span className="eyebrow">Técnico de Tecnologias de Informação</span>
            <h1>
              Desenvolvimento web e de software <em>com propósito.</em>
            </h1>
            <p className="hero-copy">
              Finalista de Informática na Universidade Pedagógica de Maputo, com experiência
              prática no desenvolvimento, integração e teste de aplicações web.
            </p>
            <div className="hero-cta">
              <a href="#projetos" className="btn btn-primary">
                Ver Projectos
              </a>
              <a href="#contacto" className="btn btn-outline">
                Entrar em Contacto
              </a>
            </div>
            <div className="availability">
              <span className="dot" />
              Disponibilidade imediata · Maputo, Moçambique
            </div>
          </div>
          <div className="hero-photo">
            <img className="portrait" src={portrait} alt="Kevin Chambule" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero

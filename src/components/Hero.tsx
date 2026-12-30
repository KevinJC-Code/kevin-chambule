import portrait from '../assets/2.jpg'
//www.com
function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="container">
        <div className="hero-grid">
          <div>
            <span className="eyebrow">Desenvolvedor de Software &amp; Soluções TI</span>
            <h1>
              Construo sistemas web <em>funcionais</em> e focados em resolver problemas reais.
            </h1>
            <p className="hero-copy">
              Desenvolvimento de aplicações web modernas, responsivas e cuidadas — com
              transparência, vontade de aprender e foco no valor que entrego.
            </p>
            <div className="hero-cta">
              <a href="#projetos" className="btn btn-primary">
                Ver Projectos
              </a>
              <a href="#contacto" className="btn btn-outline">
                Entrar em Contacto
              </a>
              <a href="/cv.pdf" className="btn btn-outline" download>
                Descarregar CV
              </a>
            </div>
            <div className="availability">
              <span className="dot" />
              Disponível para projectos, estágios e colaborações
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

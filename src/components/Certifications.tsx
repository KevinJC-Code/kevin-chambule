import { certifications } from '../data/certifications'

function Certifications() {
  return (
    <section className="alt" id="certificacoes">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Certificações</span>
          <h2>Formação complementar.</h2>
          <p>Cursos e certificações que reforçam a base técnica.</p>
        </div>
        <div className="certs-grid">
          {certifications.map((certification) => (
            <article className="cert-card" key={certification.name}>
              <div className="c-icon">
                <CertificateIcon />
              </div>
              <h3>{certification.name}</h3>
              <div className="c-meta">
                {certification.issuer} · {certification.year}
              </div>
              <a href="#contacto">Ver credencial →</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function CertificateIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="8" r="6" />
      <path d="m15.477 12.89 1.523 9.11-5-3-5 3 1.523-9.11" />
    </svg>
  )
}

export default Certifications

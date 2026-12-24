function Contact() {
  return (
    <section className="alt" id="contacto">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info">
            <span className="eyebrow">Contacto</span>
            <h2>Vamos conversar?</h2>
            <p>
              Tens um projeto em mente, uma vaga ou uma ideia para conversarmos? Fico disponível
              para falar.
            </p>
            <div className="contact-links">
              <ContactLink
                label="Email"
                value="kevin@example.com"
                href="mailto:kevin@example.com"
                icon={<EmailIcon />}
              />
              <ContactLink
                label="GitHub"
                value="github.com/kevinchambule"
                href="https://github.com"
                icon={<GitHubIcon />}
              />
              <ContactLink
                label="LinkedIn"
                value="linkedin.com/in/kevinchambule"
                href="https://linkedin.com"
                icon={<LinkedInIcon />}
              />
              <ContactLink
                label="WhatsApp"
                value="+258 84 000 0000"
                href="https://wa.me/258840000000"
                icon={<WhatsAppIcon />}
              />
            </div>
          </div>
          <form
            className="contact-form"
            action="mailto:kevin@example.com"
            method="post"
            encType="text/plain"
          >
            <div className="form-field">
              <label htmlFor="name">Nome</label>
              <input id="name" name="name" type="text" required placeholder="O teu nome" />
            </div>
            <div className="form-field">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" required placeholder="tu@exemplo.com" />
            </div>
            <div className="form-field">
              <label htmlFor="message">Mensagem</label>
              <textarea
                id="message"
                name="message"
                required
                placeholder="Conta-me mais sobre o teu projeto ou ideia..."
              />
            </div>
            <button type="submit" className="btn btn-primary">
              Enviar mensagem
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

function ContactLink({
  label,
  value,
  href,
  icon,
}: {
  label: string
  value: string
  href: string
  icon: React.ReactNode
}) {
  return (
    <a
      className="contact-link"
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel={href.startsWith('http') ? 'noreferrer' : undefined}
    >
      <span className="cl-icon">{icon}</span>
      <span>
        <span className="cl-label">{label}</span>
        <br />
        <span className="cl-value">{value}</span>
      </span>
    </a>
  )
}

function EmailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 6-10 7L2 6" />
    </svg>
  )
}

function GitHubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2z" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
    </svg>
  )
}

export default Contact

const services = [
  { title: 'Websites & Apps Web', description: 'Soluções web funcionais e responsivas.', icon: 'web' },
  { title: 'Mobile com Flutter', description: 'Apps iOS/Android a partir de uma base.', icon: 'mobile' },
  { title: 'Sistemas & Manutenção', description: 'Criação e evolução de sistemas internos.', icon: 'settings' },
  { title: 'UI/UX Responsivo', description: 'Interfaces claras e acessíveis.', icon: 'layout' },
  { title: 'APIs & Integrações', description: 'Integração de APIs e bases de dados.', icon: 'api' },
]

function Services() {
  return (
    <section id="servicos">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Como posso ajudar</span>
          <h2>Onde consigo somar ao teu projeto.</h2>
        </div>
        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.title}>
              <div className="s-icon">
                <ServiceIcon type={service.icon} />
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function ServiceIcon({ type }: { type: string }) {
  const sharedProps = {
    width: 22,
    height: 22,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
  }

  if (type === 'web') {
    return (
      <svg {...sharedProps}>
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20m-10-10a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z" />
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
  if (type === 'layout') {
    return (
      <svg {...sharedProps}>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18M9 21V9" />
      </svg>
    )
  }
  if (type === 'api') {
    return (
      <svg {...sharedProps}>
        <path d="M12 22v-5M9 8V2m6 6V2m3 6v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8h12Z" />
      </svg>
    )
  }
  return (
    <svg {...sharedProps}>
      <circle cx="12" cy="12" r="3" />
      <path d="m19.4 15 .1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5v.1a2 2 0 1 1-4 0V19a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.8l-.1-.1A2 2 0 1 1 7 4.5l.1.1a1.7 1.7 0 0 0 1.8.3 1.7 1.7 0 0 0 1-1.5v-.1a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8 1.7 1.7 0 0 0 1.5 1h.1a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1 1.7 1.7 0 0 0 .2 1.8Z" />
    </svg>
  )
}

export default Services

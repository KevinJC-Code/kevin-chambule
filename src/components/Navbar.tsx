import { useEffect, useState } from 'react'

const links = [
  ['Início', '#inicio'],
  ['Sobre', '#sobre'],
  ['Percurso', '#percurso'],
  ['Competências', '#competencias'],
  ['Projectos', '#projetos'],
  ['Certificações', '#certificacoes'],
  ['Contacto', '#contacto'],
] as const

type NavbarProps = {
  theme: 'light' | 'dark'
  onThemeChange: (theme: 'light' | 'dark') => void
}

function Navbar({ theme, onThemeChange }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeLink, setActiveLink] = useState('#inicio')
  const toggleTheme = () => onThemeChange(theme === 'dark' ? 'light' : 'dark')

  useEffect(() => {
    const sections = links
      .map(([, href]) => document.querySelector<HTMLElement>(href))
      .filter((section): section is HTMLElement => section !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveLink(`#${entry.target.id}`)
          }
        })
      },
      { rootMargin: '-25% 0px -65% 0px' },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <header className="navbar">
        <div className="container">
          <a href="#inicio" className="logo">
            Kevin<span>.</span>Chambule
          </a>
          <nav aria-label="Navegação principal">
            <ul className="nav-links">
              {links.map(([label, href]) => (
                <li key={href}>
                  <a href={href} aria-current={activeLink === href ? 'location' : undefined}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="nav-actions">
            <button
              className="icon-btn"
              type="button"
              aria-label="Alternar tema"
              title="Alternar tema"
              onClick={toggleTheme}
            >
              {theme === 'dark' ? <MoonIcon /> : <SunIcon />}
            </button>
            <a href="#contacto" className="btn btn-primary">
              Falar comigo
            </a>
            <button
              className="icon-btn menu-toggle"
              type="button"
              aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>
      <nav className={`mobile-menu${menuOpen ? ' open' : ''}`} aria-label="Navegação móvel">
        {links.map(([label, href]) => (
          <a
            href={href}
            key={href}
            aria-current={activeLink === href ? 'location' : undefined}
            onClick={() => setMenuOpen(false)}
          >
            {label}
          </a>
        ))}
        <a href="#contacto" className="btn btn-primary" onClick={() => setMenuOpen(false)}>
          Falar comigo
        </a>
      </nav>
    </>
  )
}

function SunIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41m14.14-14.14-1.41 1.41" />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  )
}

function MenuIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M3 6h18M3 12h18M3 18h18" />
    </svg>
  )
}

export default Navbar

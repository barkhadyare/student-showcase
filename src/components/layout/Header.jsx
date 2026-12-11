import { useEffect, useState } from 'react'
import { Layers3, ArrowUpRight, Menu, X } from 'lucide-react'
import { useActiveSection } from '../../hooks/useActiveSection.js'

const NAV_LINKS = [
  { href: '#home', label: 'Home', id: 'home' },
  { href: '#projects', label: 'Projects', id: 'projects' },
  { href: '#about', label: 'About', id: 'about' },
]

const SECTION_IDS = NAV_LINKS.map((link) => link.id)

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const activeSection = useActiveSection(SECTION_IDS)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth > 900) setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className={`header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container nav">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-icon">
            <Layers3 size={20} />
          </span>
          <span>
            Student<span className="brand-accent">Showcase</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={activeSection === link.id ? 'is-active' : undefined}
              aria-current={activeSection === link.id ? 'location' : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a className="nav-cta" href="#projects">
            Explore Projects <ArrowUpRight size={16} />
          </a>
          <button
            type="button"
            className="nav-toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={`mobile-menu${menuOpen ? ' is-open' : ''}`}>
        <nav aria-label="Mobile navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={activeSection === link.id ? 'is-active' : undefined}
              onClick={closeMenu}
            >
              {link.label}
            </a>
          ))}
          <a className="button primary mobile-cta" href="#projects" onClick={closeMenu}>
            Explore Projects <ArrowUpRight size={16} />
          </a>
        </nav>
      </div>
    </header>
  )
}

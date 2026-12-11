import { Layers3 } from 'lucide-react'

const FOOTER_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#projects', label: 'Projects' },
  { href: '#about', label: 'About' },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <a className="brand" href="#home">
            <span className="brand-icon">
              <Layers3 size={18} />
            </span>
            <span>
              Student<span className="brand-accent">Showcase</span>
            </span>
          </a>
          <p>Built to learn. Designed to inspire.</p>
        </div>

        <nav className="footer-links" aria-label="Footer navigation">
          {FOOTER_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="footer-meta">
          <span>© {new Date().getFullYear()} Student Showcase</span>
          <span>Crafted with React &amp; Sanity</span>
        </div>
      </div>
    </footer>
  )
}

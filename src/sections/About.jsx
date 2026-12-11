import { Lightbulb, HeartHandshake, Zap } from 'lucide-react'

const POINTS = [
  {
    icon: Lightbulb,
    title: 'Creative thinking',
    text: 'Transform ideas into useful digital experiences.',
  },
  {
    icon: Zap,
    title: 'Real-world skills',
    text: 'Practice React components and clean project structure.',
  },
  {
    icon: HeartHandshake,
    title: 'Built for learning',
    text: 'Designed for easy content management as the showcase grows.',
  },
]

export default function About() {
  return (
    <section className="about-section" id="about" aria-labelledby="about-title">
      <div className="container about-grid">
        <div data-reveal>
          <span className="section-kicker">About this platform</span>
          <h2 id="about-title">
            Learning by building.
            <br />
            <span className="gradient-text">Growing by sharing.</span>
          </h2>
          <p>
            Student Showcase is a practical learning project where students turn
            ideas into interactive applications. Content is managed in Sanity CMS,
            while the frontend focuses on clean components, thoughtful design, and
            accessible experiences.
          </p>
          <a href="#projects" className="text-link">
            Explore student work <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="about-points" data-reveal style={{ '--delay': '120ms' }}>
          {POINTS.map(({ icon: Icon, title, text }) => (
            <div key={title}>
              <Icon aria-hidden="true" />
              <span>
                <strong>{title}</strong>
                <small>{text}</small>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

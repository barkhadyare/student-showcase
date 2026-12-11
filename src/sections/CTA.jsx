import { ArrowUpRight, Sparkles } from 'lucide-react'

export default function CTA() {
  return (
    <section className="cta-section" aria-labelledby="cta-title">
      <div className="container">
        <div className="cta-panel" data-reveal>
          <span className="eyebrow">
            <Sparkles size={14} /> Keep exploring
          </span>
          <h2 id="cta-title">
            Every project here
            <br />
            <span className="gradient-text">started with an idea.</span>
          </h2>
          <p>
            Browse the work, meet the creators, and get inspired for what you build
            next.
          </p>
          <div className="cta-actions">
            <a className="button primary" href="#projects">
              Browse Projects <ArrowUpRight size={18} />
            </a>
            <a className="button secondary" href="#about">
              About the showcase
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

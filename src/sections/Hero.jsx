import { ArrowRight, Sparkles, Code2, Palette, Rocket } from 'lucide-react'

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg" aria-hidden="true">
        <span className="hero-grid-lines" />
        <span className="hero-glow hero-glow-1" />
        <span className="hero-glow hero-glow-2" />
      </div>

      <div className="container hero-grid">
        <div className="hero-copy" data-reveal>
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            Where ideas come to life
          </span>

          <h1>
            Discover what
            <br />
            <span className="gradient-text">students can</span>
            <br />
            create.
          </h1>

          <p>
            Explore inspiring projects built by the next generation of developers,
            designers, and digital creators.
          </p>

          <div className="hero-actions">
            <a className="button primary" href="#projects">
              Explore Projects <ArrowRight size={18} />
            </a>
            <a className="button secondary" href="#about">
              Learn More
            </a>
          </div>

          <div className="hero-note">
            <span className="avatar-stack" aria-hidden="true">
              <i>A</i>
              <i>F</i>
              <i>M</i>
            </span>
            <span>Made by students, powered by creativity</span>
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <span className="visual-glow" />

          <div className="visual-main">
            <div className="visual-top">
              <span className="window-dots">
                <i />
                <i />
                <i />
              </span>
              <span className="visual-file">student-project.jsx</span>
            </div>

            <div className="code-lines">
              <div>
                <b>const</b> <em>idea</em> = <span>'something amazing'</span>;
              </div>
              <div>
                <b>function</b> <em>buildFuture</em>() {'{'}
              </div>
              <div className="indent">
                <b>return</b> <span>&lt;Creativity /&gt;</span>;
              </div>
              <div>{'}'}</div>
            </div>

            <div className="visual-preview">
              <span className="preview-icon">
                <Rocket size={22} />
              </span>
              <div>
                <strong>Your next big idea</strong>
                <small>Starts right here.</small>
              </div>
              <ArrowRight size={18} />
            </div>
          </div>

          <div className="float-card float-code">
            <Code2 size={18} /> Development
          </div>
          <div className="float-card float-design">
            <Palette size={18} /> Design
          </div>
        </div>
      </div>
    </section>
  )
}

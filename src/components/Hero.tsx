interface HeroProps {
  onOpenReader: () => void
}

export default function Hero({ onOpenReader }: HeroProps) {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="container hero-content">
        <p className="section-label">SEEIA Connect</p>
        <h1 id="hero-heading">
          <span>Africa’s Potential</span>
          <span>Our Shared Future</span>
        </h1>
        <div className="accent-bar hero-accent" aria-hidden="true" />
        <p className="hero-intro">
          SEEIA Connect is a diaspora-led organisation bringing together skills,
          capital and networks for economic and entrepreneurial development
          across Africa.
        </p>
        <div className="hero-actions">
          <button
            type="button"
            onClick={onOpenReader}
            className="btn btn-primary"
          >
            Read the full document
          </button>
          <a href="#work" className="btn btn-outline-light">
            Explore our work <span className="btn-arrow" aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  )
}

import './Hero.css';

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-image" />

      <div className="hero-content">
        <p className="hero-eyebrow">A PERSONAL PHOTOGRAPHY JOURNAL</p>

        <h1>
          Through
          <br />
          My Lens<span>.</span>
        </h1>

        <p className="hero-tagline">The world, as I see it.</p>

        <a href="#gallery" className="hero-link">
          <span>EXPLORE THE GALLERY</span>
          <span className="hero-link-arrow">↗</span>
        </a>
      </div>

      <div className="hero-bottom">
        <span>CAPTURING MOMENTS, ONE FRAME AT A TIME</span>
        <span>PHOTOGRAPHY BY CHRISTIAN ARVIE BENITO</span>
      </div>

      <span className="hero-index">01 — 01</span>
    </section>
  );
}

export default Hero;

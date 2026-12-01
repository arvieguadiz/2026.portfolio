import './About.css';

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-content">
        <div className="about-heading">
          <p className="section-eyebrow">BEHIND THE CAMERA</p>

          <h2>
            The beauty is in
            <br />
            the <em>details.</em>
          </h2>
        </div>

        <div className="about-description">
          <p className="about-intro">
            Hello, I'm Christian Arvie. I find beauty in the places we visit,
            the moments we experience, and the little details we often overlook.
          </p>

          <p>
            Photography gives me a way to slow down, observe the world around
            me, and preserve moments worth remembering. From landscapes and
            architecture to everyday scenes, I enjoy discovering different
            perspectives through my camera.
          </p>

          <p>
            Through My Lens is a personal collection of these moments and the
            stories behind them.
          </p>
        </div>
      </div>

      <div className="about-details">
        <div className="about-detail">
          <span className="about-detail-label">MY CAMERA</span>
          <h3>Mirrorless</h3>
        </div>

        <div className="about-detail">
          <span className="about-detail-label">FAVORITE SUBJECTS</span>
          <h3>Nature, Streets & Architecture</h3>
        </div>

        <div className="about-detail">
          <span className="about-detail-label">MY APPROACH</span>
          <h3>Finding beauty in the ordinary</h3>
        </div>
      </div>

      <p className="about-signature">Christian Arvie Benito</p>
    </section>
  );
}

export default About;

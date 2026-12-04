import './About.css';

const lenses = [
  {
    name: 'Sigma 56mm f/1.4 DC DN',
    type: 'Contemporary · Prime lens',
    description:
      'Ideal for portraits, subject isolation, and beautiful background blur.',
  },
  {
    name: 'Sony E PZ 18–105mm f/4 G OSS',
    type: 'G Series · Zoom lens',
    description:
      'A versatile zoom for travel, landscapes, and everyday photography.',
  },
  {
    name: 'Sony E PZ 16–50mm f/3.5–5.6 OSS',
    type: 'Kit lens · Zoom lens',
    description:
      'A compact everyday lens for casual shooting and wide perspectives.',
  },
];

const photographyDetails = [
  {
    label: 'MY CAMERA',
    title: 'Sony α6400',
    description: 'APS-C mirrorless camera',
  },
  {
    label: 'FAVORITE SUBJECTS',
    title: 'Nature, Streets & Architecture',
    description: 'Exploring places, people, and everyday moments',
  },
  {
    label: 'MY APPROACH',
    title: 'Finding beauty in the ordinary',
    description: 'Observing details and capturing natural perspectives',
  },
];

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
        {photographyDetails.map((detail, index) => (
          <div className="about-detail" key={detail.label}>
            <span className="about-detail-index">
              {String(index + 1).padStart(2, '0')}
            </span>

            <span className="about-detail-label">{detail.label}</span>
            <h3>{detail.title}</h3>
            <p>{detail.description}</p>
          </div>
        ))}
      </div>

      <div className="gear-section">
        <div className="gear-heading">
          <div>
            <p className="section-eyebrow">MY EQUIPMENT</p>
            <h3>
              Behind every <em>frame.</em>
            </h3>
          </div>

          <p className="gear-intro">
            The camera and lenses I use to explore the world and capture moments
            from my perspective.
          </p>
        </div>

        <div className="gear-camera">
          <span className="gear-number">01 / CAMERA</span>

          <div className="gear-camera-info">
            <h4>Sony α6400</h4>
            <p>APS-C Mirrorless Camera · E-mount</p>
          </div>
        </div>

        <div className="gear-lenses">
          <div className="gear-lenses-heading">
            <span className="gear-number">02 / LENSES</span>
            <span className="gear-count">03 LENSES</span>
          </div>

          {lenses.map((lens, index) => (
            <div className="gear-lens" key={lens.name}>
              <span className="gear-lens-index">
                {String(index + 1).padStart(2, '0')}
              </span>

              <div className="gear-lens-info">
                <h4>{lens.name}</h4>
                <span>{lens.type}</span>
                <p>{lens.description}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="gear-note">
          Equipment details are listed for reference. Photograph-specific camera
          settings and lens information will appear with each image when
          available.
        </p>
      </div>

      <p className="about-signature">Christian Arvie Benito</p>
    </section>
  );
}

export default About;

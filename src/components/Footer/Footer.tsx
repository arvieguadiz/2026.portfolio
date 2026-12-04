import './Footer.css';

function Footer() {
  return (
    <>
      <section className="contact-section" id="contact">
        <p className="section-eyebrow">LET'S CONNECT</p>

        <h2>
          Have a moment
          <br />
          worth <em>capturing?</em>
        </h2>

        <p className="contact-description">
          Whether you'd like to share a thought, talk about photography, or
          simply say hello, I'd love to hear from you.
        </p>

        <a className="contact-email" href="mailto:arvieguadiz@gmail.com">
          <span>arvieguadiz@gmail.com</span>
          <span className="contact-email-arrow" aria-hidden="true">
            ↗
          </span>
        </a>
      </section>

      <footer className="page-footer">
        <span className="footer-brand">THROUGH MY LENS.</span>

        <span className="footer-credit">
          PHOTOGRAPHED BY CHRISTIAN ARVIE BENITO
        </span>

        <span className="footer-copyright">
          © {new Date().getFullYear()} ALL RIGHTS RESERVED
        </span>
      </footer>
    </>
  );
}

export default Footer;

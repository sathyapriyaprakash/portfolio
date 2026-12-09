
function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="portfolio-footer">
      <div className="footer-container">

        <div className="footer-top">

          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              SP<span>.</span>
            </a>

            <h3>Sathyapriya Prakash</h3>

            <p>
              Web Developer | Java Programmer | UI/UX Enthusiast
            </p>

            <span className="footer-location">
              Tiruppur, Tamil Nadu, India
            </span>
          </div>

          <div className="footer-column">
            <h4>EXPLORE</h4>
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#education">Education</a>
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
          </div>

          <div className="footer-column">
            <h4>MY WORK</h4>
            <a href="#projects">Projects</a>
            <a href="#certifications">Certifications</a>
            <a href="#achievements">Achievements</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-column">
            <h4>CONNECT</h4>
            <a href="mailto:sathyapriya09@gmail.com">Email ↗</a>
            <a
              href="https://github.com/sathyapriyaprakash"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
            <a
              href="https://www.linkedin.com/in/sathyapriyaprakash/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>

        </div>

        <div className="footer-divider"></div>

        <div className="footer-bottom">
          <p>
            © {year} Sathyapriya Prakash. All rights reserved.
          </p>

          <p className="footer-made">
            Designed & Developed with <span>♥</span>
          </p>

          <button
            className="back-to-top"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            ↑
          </button>
        </div>

      </div>
    </footer>
  );
}

export default Footer;

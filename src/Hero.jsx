
import './hero.css';
import ParticleWave from './ParticleWave.jsx';
import CursorWave from './CursorWave.jsx';
function Hero() {
  return (
    <section className="hero" id="home">

      {/* Background effects */}
      <div className="hero-glow"></div>
      <ParticleWave />
       <CursorWave />
      {/* Navigation */}
      <nav className="navbar">
        <a href="#home" className="logo">
          SP<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#education">Education</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-contact">
          Let's Talk ↗
        </a>
      </nav>

      {/* Main Hero Content */}
      <div className="hero-content">

        {/* Left Side - Text */}
        <div className="hero-text">

          <span className="hero-tag">
            HELLO, I'M
          </span>

          <h1 className="hero-name">
            SATHYAPRIYA
            <span>PRAKASH.</span>
          </h1>

          <p className="hero-role">
            WEB DEVELOPER <b>/</b>
            JAVA PROGRAMMER <b>/</b>
            UI/UX ENTHUSIAST
          </p>

          <p className="hero-description">
            Building meaningful digital experiences through
            web development, creative design and emerging
            technologies.
          </p>

          {/* Buttons */}
          
<div className="hero-buttons">
  <a
    href="#projects"
    className="primary-btn magnetic-btn"
    onPointerMove={(event) => {
      const rect = event.currentTarget.getBoundingClientRect();

      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;

      event.currentTarget.style.setProperty(
        '--move-x',
        `${x * 0.18}px`
      );

      event.currentTarget.style.setProperty(
        '--move-y',
        `${y * 0.18}px`
      );
    }}
    onPointerLeave={(event) => {
      event.currentTarget.style.setProperty('--move-x', '0px');
      event.currentTarget.style.setProperty('--move-y', '0px');
    }}
  >
    Explore My Work ↗
  </a>

  <a
    href="#contact"
    className="secondary-btn magnetic-btn"
    onPointerMove={(event) => {
      const rect = event.currentTarget.getBoundingClientRect();

      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;

      event.currentTarget.style.setProperty(
        '--move-x',
        `${x * 0.18}px`
      );

      event.currentTarget.style.setProperty(
        '--move-y',
        `${y * 0.18}px`
      );
    }}
    onPointerLeave={(event) => {
      event.currentTarget.style.setProperty('--move-x', '0px');
      event.currentTarget.style.setProperty('--move-y', '0px');
    }}
  >
    Contact Me
  </a>
</div>


          {/* Social Links */}
          <div className="hero-socials">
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

        {/* Right Side - Profile */}
        <div className="hero-image-area">

          {/* Rotating Rings */}
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>
          <div className="orbit orbit-three"></div>

          {/* Profile Image */}
          
<div
  className="image-frame"
  onPointerMove={(event) => {
    const rect = event.currentTarget.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    const rotateY = (x - 0.5) * 18;
    const rotateX = (0.5 - y) * 18;

    event.currentTarget.style.setProperty(
      '--rotate-x',
      `${rotateX}deg`
    );

    event.currentTarget.style.setProperty(
      '--rotate-y',
      `${rotateY}deg`
    );
  }}
  onPointerLeave={(event) => {
    event.currentTarget.style.setProperty('--rotate-x', '0deg');
    event.currentTarget.style.setProperty('--rotate-y', '0deg');
  }}
>
  <img
    src="/images/profilepic.png"
    alt="Sathyapriya Prakash"
  />
</div>


          {/* Floating Skill Badges */}
          <div className="floating-skill skill-java">
            <span className="skill-icon">☕</span>
            Java
          </div>

          <div className="floating-skill skill-web">
            <span className="skill-icon">&lt;/&gt;</span>
            Web Development
          </div>

          <div className="floating-skill skill-ui">
            <span className="skill-icon">✦</span>
            UI/UX Design
          </div>

          <div className="floating-skill skill-ai">
            <span className="skill-icon">✧</span>
            AI Tools
          </div>

          <div className="floating-skill skill-db">
            <span className="skill-icon">◇</span>
            Database
          </div>

          {/* CGPA Card */}
          <div className="floating-card">
            <span>✦</span>
            CSE STUDENT · CGPA 8.85
          </div>

        </div>
      </div>

      {/* Bottom Label */}
      <div className="hero-bottom">
        <span>SCROLL TO EXPLORE</span>
        <span>01 — 09</span>
      </div>

    </section>
  );
}

export default Hero;

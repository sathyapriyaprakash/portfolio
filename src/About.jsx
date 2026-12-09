
function About() {
  const highlights = [
    {
      icon: "✦",
      title: "8.85",
      subtitle: "Current CGPA"
    },
    {
      icon: "</>",
      title: "CSE",
      subtitle: "Computer Science Engineering"
    },
    {
      icon: "⌘",
      title: "Design + Code",
      subtitle: "My areas of interest"
    }
  ];

  const qualities = [
    "Creative Thinker",
    "Problem Solver",
    "Continuous Learner"
  ];

  return (
    <section className="portfolio-section about-section reveal" id="about">

      <div className="section-container">

        <span className="section-label">02 — ABOUT ME</span>

        <h2 className="about-main-heading">
          More than just <span>writing code.</span>
        </h2>

        <p className="section-description">
          A curious mind, a creative perspective and a passion
          for building meaningful digital experiences.
        </p>

        <div className="about-layout">

          {/* Main introduction */}

          <article className="about-intro-card">

            <div className="about-card-top">
              <span className="about-small-label">WHO I AM</span>
              <span className="about-decoration">✳</span>
            </div>

            <h3>
              Hello, I'm <span>Sathyapriya.</span>
            </h3>

            <p>
              I'm a Computer Science Engineering student at
              K.S.R. College of Engineering, passionate about
              web development, Java programming and UI/UX design.
            </p>

            <p>
              I enjoy transforming ideas into responsive,
              interactive web experiences. I also explore
              AI-powered tools and emerging technologies to
              improve the way I learn, design and develop.
            </p>

            <p>
              I'm continuously learning, experimenting and
              improving my problem-solving skills while
              exploring the intersection of technology and creativity.
            </p>

            <div className="about-qualities">
              {qualities.map((quality) => (
                <span key={quality}>{quality}</span>
              ))}
            </div>

            <a href="#contact" className="about-connect">
              Let's Connect <span>↗</span>
            </a>

          </article>

          {/* Highlight cards */}

          <div className="about-highlights">

            {highlights.map((item, index) => (

              <article
                className="about-highlight-card"
                key={item.title}
                style={{ "--card-index": index }}
              >

                <span className="highlight-icon">
                  {item.icon}
                </span>

                <h3>{item.title}</h3>

                <p>{item.subtitle}</p>

                <span className="highlight-line"></span>

              </article>

            ))}

          </div>

        </div>

        {/* Interests */}

        <div className="about-interests">

          <span className="about-small-label">WHAT I'M INTERESTED IN</span>

          <div className="interest-list">
            <span>Web Development</span>
            <span>Java Programming</span>
            <span>UI/UX Design</span>
            <span>Artificial Intelligence</span>
          </div>

        </div>

      </div>
    </section>
  );
}

export default About;

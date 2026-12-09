
function Certifications() {
  const certifications = [
    {
      number: "01",
      title: "UI/UX Design",
      icon: "✧",
      type: "DESIGN"
    },
    {
      number: "02",
      title: "Web Development",
      icon: "</>",
      type: "DEVELOPMENT"
    },
    {
      number: "03",
      title: "AI / ML",
      icon: "✦",
      type: "ARTIFICIAL INTELLIGENCE"
    },
    {
      number: "04",
      title: "MongoDB",
      icon: "◈",
      type: "DATABASE"
    },
    {
      number: "05",
      title: "Inter College Hackathon",
      icon: "⚡",
      type: "PARTICIPATION"
    },
    {
      number: "06",
      title: "Paper Presentation",
      icon: "▤",
      type: "TECHNICAL EVENT"
    },
    {
      number: "07",
      title: "Code Debugging",
      icon: "</>",
      type: "TECHNICAL EVENT"
    }
  ];

  return (
    <section
      className="portfolio-section reveal"
      id="certifications"
    >
      <div className="section-container">

        <span className="section-label">
          06 — CERTIFICATIONS
        </span>

        <h2>
          Learning & <span>Certifications.</span>
        </h2>

        <p className="section-description">
          Areas of learning, technical participation and skill development.
        </p>

        <div className="certifications-grid">

          {certifications.map((item) => (
            <article
              className="certification-card"
              key={item.number}
            >

              <div className="certification-top">
                <span className="certification-number">
                  {item.number}
                </span>

                <span className="certification-type">
                  {item.type}
                </span>
              </div>

              <div className="certification-icon">
                {item.icon}
              </div>

              <h3>{item.title}</h3>

              <div className="certification-bottom">
                <span>LEARNING & PARTICIPATION</span>
                <span className="certification-arrow">↗</span>
              </div>

            </article>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Certifications;

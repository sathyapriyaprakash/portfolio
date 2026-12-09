
function Achievements() {
  const achievements = [
    {
      number: "01",
      title: "KITE-ODYSSEY 3.0",
      category: "Debugging",
      description:
        "Participated and cleared 2 out of 3 rounds.",
      icon: "⌘"
    },
    {
      number: "02",
      title: "KITE-ODYSSEY 3.0",
      category: "Prompt Engineering",
      description:
        'Secured 2nd place in the "Master the Prompt" competition.',
      highlight: "2ND PLACE",
      icon: "🏆"
    },
    {
      number: "03",
      title: "Typewriting English",
      category: "First Class with Distinction",
      description:
        "Successfully completed English typewriting with distinction.",
      icon: "✍"
    },
    {
      number: "04",
      title: "Honors Diploma",
      category: "Computer Applications",
      description:
        "Honors Diploma in Computer Applications.",
      icon: "✦"
    }
  ];

  return (
    <section
      className="portfolio-section reveal"
      id="achievements"
    >
      <div className="section-container">

        <span className="section-label">
          07 — ACHIEVEMENTS
        </span>

        <h2>
          Milestones & <span>Achievements.</span>
        </h2>

        <p className="section-description">
          Competitions, accomplishments and milestones along my journey.
        </p>

        <div className="achievements-grid">

          {achievements.map((item) => (
            <article
              className={`achievement-card ${
                item.highlight ? "featured-achievement" : ""
              }`}
              key={item.number}
            >

              <div className="achievement-top">

                <span className="achievement-number">
                  {item.number}
                </span>

                {item.highlight && (
                  <span className="achievement-highlight">
                    ✦ {item.highlight}
                  </span>
                )}

              </div>

              <div className="achievement-icon">
                {item.icon}
              </div>

              <h3>{item.title}</h3>

              <h4>{item.category}</h4>

              <p>{item.description}</p>

              <div className="achievement-bottom">
                <span>MILESTONE {item.number}</span>
                <span>↗</span>
              </div>

            </article>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Achievements;

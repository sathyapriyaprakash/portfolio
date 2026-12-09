
function Experience() {
  const experiences = [
    {
      number: "01",
      company: "IMAGIVITE Technology Pvt. Ltd.",
      role: "Web Development",
      points: [
        "Developed responsive web pages using HTML, CSS, JavaScript and Bootstrap.",
        "Built interactive user interface components.",
        "Improved webpage responsiveness and cross-browser compatibility.",
        "Practised frontend debugging and industry coding standards."
      ],
      technologies: ["HTML", "CSS", "JavaScript", "Bootstrap"]
    },
    {
      number: "02",
      company: "NEURA AI SOLUTION",
      role: "AI & Machine Learning",
      points: [
        "Learned Generative AI, Large Language Models and prompt engineering.",
        "Developed AI-based mini applications using Python and Google Gemini API.",
        "Explored Deep Learning and Natural Language Processing fundamentals.",
        "Strengthened problem-solving through practical assignments."
      ],
      technologies: ["Python", "Generative AI", "Gemini API", "NLP"]
    }
  ];

  return (
    <section className="portfolio-section reveal" id="experience">
      <div className="section-container">

        <span className="section-label">03 — EXPERIENCE</span>

        <h2>
          Where I Gained <span>Experience.</span>
        </h2>

        <p className="section-description">
          Learning through practical exposure, experimentation
          and real-world technology.
        </p>

        <div className="experience-journey">

          <div className="experience-road">
            <div className="experience-road-dashes"></div>
          </div>

          <div className="experience-grid">

            {experiences.map((item) => (
              <div className="experience-stop" key={item.number}>

                <div className="experience-marker">
                  {item.number}
                </div>

                <article className="experience-card">

                  <span className="card-tag">INTERNSHIP</span>

                  <h3>{item.company}</h3>

                  <h4>{item.role}</h4>

                  <div className="experience-divider"></div>

                  <span className="experience-subtitle">
                    WHAT I LEARNED
                  </span>

                  <ul>
                    {item.points.map((point, index) => (
                      <li key={index}>{point}</li>
                    ))}
                  </ul>

                  <span className="experience-subtitle">
                    TECHNOLOGIES
                  </span>

                  <div className="skill-tags">
                    {item.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>

                </article>

              </div>
            ))}

          </div>

          <div className="experience-finish">
            <span>✦</span>
            ALWAYS LEARNING. ALWAYS GROWING.
          </div>

        </div>
      </div>
    </section>
  );
}

export default Experience;

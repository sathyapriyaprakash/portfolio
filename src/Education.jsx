
function Education() {
  const education = [
    {
      number: "01",
      label: "CURRENTLY PURSUING",
      title: "B.E. Computer Science and Engineering",
      institution: "K.S.R. College of Engineering",
      location: "Tamil Nadu, India",
      result: "CGPA: 8.85",
      status: "CURRENTLY STUDYING"
    },
    {
      number: "02",
      label: "HIGHER SECONDARY",
      title: "12th Standard",
      institution: "Nyruthi Vidhya Bhavan Matric Higher Secondary School",
      location: "Tiruppur, Tamil Nadu",
      result: "80.83%"
    },
    {
      number: "03",
      label: "SECONDARY SCHOOL",
      title: "10th Standard",
      institution: "Nyruthi Vidhya Bhavan Matric Higher Secondary School",
      location: "Tiruppur, Tamil Nadu",
      result: "94.6%"
    }
  ];

  return (
    <section className="portfolio-section reveal" id="education">
      <div className="section-container">

        <span className="section-label">02 — EDUCATION</span>

        <h2>
          My Academic <span>Journey.</span>
        </h2>

        <p className="section-description">
          Every milestone is a step forward in my learning journey.
        </p>

        <div className="horizontal-journey">

          {/* Animated connecting road */}
          <div className="horizontal-road">
            
            
          </div>

          <div className="education-horizontal-grid">

            {education.map((item, index) => (
              <div
                className="horizontal-stop"
                key={item.number}
                style={{ "--education-index": index }}
              >

                <div className="horizontal-marker">
                  {item.number}
                </div>

                <article className="education-card">

                  <span className="card-tag">
                    {item.label}
                  </span>

                  <h3>{item.title}</h3>

                  <h4>{item.institution}</h4>

                  <p>{item.location}</p>

                  <div className="education-result">
                    {item.result}
                  </div>

                  {item.status && (
                    <span className="current-status">
                      {item.status}
                    </span>
                  )}

                  <span className="education-card-decoration">
                    ✦
                  </span>

                </article>

              </div>
            ))}

          </div>

          <div className="journey-finish">
            <span>✦</span>
            THE JOURNEY CONTINUES
          </div>

        </div>
      </div>
    </section>
  );
}

export default Education;

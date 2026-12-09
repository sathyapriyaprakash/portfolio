
import { useState } from "react";

function Skills() {
  const [activeCategory, setActiveCategory] = useState("Web Development");

  const categories = {
    "Web Development": [
      "HTML",
      "CSS",
      "JavaScript",
      "React"
    ],

    "Programming": [
      "Java",
      "C (Basics)",
      "Python (Basics)"
    ],

    "Backend & Database": [
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs"
    ],

    "UI/UX & AI Tools": [
      "Figma",
      "Canva",
      "Design Thinking",
      "ChatGPT",
      "Claude",
      "Gemini",
      "Google Antigravity",
      "Cursor AI"
    ]
  };

  return (
    <section className="portfolio-section reveal" id="skills">
      <div className="section-container">

        <span className="section-label">
          04 — MY SKILLS
        </span>

        <h2>
          Technologies I <span>Work With.</span>
        </h2>

        <p className="section-description">
          Tools and technologies I explore to create
          meaningful digital experiences.
        </p>

        <div className="skills-layout">

          <div className="skills-categories">
            {Object.keys(categories).map((category) => (
              <button
                key={category}
                className={
                  activeCategory === category
                    ? "skill-category active"
                    : "skill-category"
                }
                onClick={() => setActiveCategory(category)}
              >
                <span>{category}</span>
                <span className="category-arrow">↗</span>
              </button>
            ))}
          </div>

          <div className="skills-display" key={activeCategory}>

            <span className="skills-display-label">
              EXPLORE CATEGORY
            </span>

            <h3>{activeCategory}</h3>

            <div className="skills-items">
              {categories[activeCategory].map((skill, index) => (
                <div
                  className="skill-item"
                  key={skill}
                  style={{
                    animationDelay: `${index * 0.08}s`
                  }}
                >
                  <span className="skill-dot"></span>
                  {skill}
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default Skills;


const projects = [
  {
    number: "01",
    title: "PokéQuest",
    category: "REACT · WEB DEVELOPMENT",
    image: "/images/pokequest.png",
    description:
      "An interactive Pokémon exploration platform where users can explore Pokémon, build teams, compare Pokémon and test their knowledge.",
    technologies: ["React", "JavaScript", "Axios", "PokéAPI", "CSS"],
    github: "https://github.com/sathyapriyaprakash/PokeQuest-React",
    demo: "https://poke-quest-react.vercel.app/"
  },
  {
    number: "02",
    title: "AI Resume Analyzer",
    category: "AI · MACHINE LEARNING",
    image: "/images/resume-analyzer.png",
    description:
      "An AI-powered application that analyzes uploaded resumes, identifies skills and provides resume insights and career recommendations.",
    technologies: [
      "Python",
      "Streamlit",
      "Google Gemini API",
      "Pandas"
    ]
  },
  {
    number: "03",
    title: "Cafe Website",
    category: "FRONTEND · WEB DESIGN",
    image: "/images/cafe-website.png",
    description:
      "A responsive cafe website featuring food menus, attractive layouts and a user-friendly interface.",
    technologies: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/sathyapriyaprakash/cafe_website"
  }
];

function Projects() {
  return (
    <section className="portfolio-section reveal" id="projects">

      <div className="section-container">

        <span className="section-label">
          05 — PROJECTS
        </span>

        <h2>
          Things I've <span>Built.</span>
        </h2>

        <p className="section-description">
          A collection of projects where I turn ideas into working applications.
        </p>

        <div className="projects-grid">

          {projects.map((project) => (

            <article className="project-card" key={project.number}>

              <div className="project-top">
                <span>{project.number}</span>
                <small>{project.category}</small>
              </div>

              <div className="project-image">
                <img
                  src={project.image}
                  alt={`${project.title} preview`}
                />
              </div>

              <h3>{project.title}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <div className="project-tech">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="project-links">

                {project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub ↗
                  </a>
                ) : (
                  <span className="project-unavailable">
                    Project details available on request
                  </span>
                )}

                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live Demo ↗
                  </a>
                )}

              </div>

            </article>

          ))}

        </div>
      </div>
    </section>
  );
}

export default Projects;

import { projects } from "./projectData";

export default function Projects() {
    return(
        <section
      id="projects"
      className="projects-section"
      aria-labelledby="projects-heading"
    >
      <div className="projects-container">
        <header className="projects-header">
          <h2 id="projects-heading">Projects</h2>
          <p>All my projects include links to the code and live version. Click the button to learn more about each one.</p>
        </header>

        <div className="projects-list">
          {projects.map((project) => (
            <article key={project.id} className="project-card">
              <div className="project-image-grid">
                {[project.image, project.secondImage].map((image, index) => (
                  <a
                    key={image}
                    className="project-screenshot"
                    href={image}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.name} screenshot ${index + 1} in a new tab`}
                  >
                    <img className="project-image" src={image} alt="" loading="lazy" />
                    <span>View full screenshot</span>
                  </a>
                ))}
              </div>

              <div className="project-content">
                <h3>{project.name}</h3>
                {project.description && <p>{project.description}</p>}

                <div className="project-links">
                  <a className="project-learn-more" href={`?project=${project.id}`} aria-label={`Learn more about ${project.name}`}>
                    Learn more
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

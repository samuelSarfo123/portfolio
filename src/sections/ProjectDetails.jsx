import { FaGithub } from "react-icons/fa";
import ScreenshotPreview from "../components/ScreenshotPreview";

export default function ProjectDetails({ project }) {
  const screenshots = [
    { src: project.laptopImage, label: "Laptop", className: "project-laptop-screenshot" },
    { src: project.mobileImage, label: "Mobile", className: "project-mobile-screenshot" },
  ].filter(({ src }) => src);

  return (
    <article>
      <div className="projects-container project-detail-back">
        <a href={`${window.location.pathname}#projects`}>Back to projects</a>
      </div>
      <header className="home-hero project-detail-hero">
        <h1>{project.name}</h1>
        <div className="project-links">
          {project.liveUrl && <a href={project.liveUrl}>Live demo</a>}
          {project.codeUrl && (
            <a href={project.codeUrl}>
              <FaGithub aria-hidden="true" style={{ marginInlineEnd: "0.5em" }} />
              View source
            </a>
          )}
        </div>
      </header>

      <div className="projects-section">
        <div className="projects-container">
          <section className="project-detail-section">
            <h2>Project overview</h2>
            <p>{project.overview || project.description}</p>
          </section>

          <section className="project-detail-section">
            <h2>Tools Used</h2>
            <ul className="project-skills">
              {project.skills.map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
          </section>

          <section className="project-detail-section" aria-labelledby="project-screenshots">
            <h2 id="project-screenshots">Screenshots</h2>
            <div className="project-image-grid project-detail-gallery">
              {screenshots.map(({ src, label, className }) => (
                <ScreenshotPreview
                  key={label}
                  className={className}
                  src={src}
                  label={`${label} view`}
                  description={`${project.name} ${label.toLowerCase()} screenshot`}
                />
              ))}
            </div>
          </section>
        </div>
      </div>
    </article>
  );
}

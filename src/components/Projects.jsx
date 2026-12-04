import projects from "../data/projects.json";
import SectionHeading from "./SectionHeading.jsx";

function ProjectVisual({ project, number }) {
  return (
    <div className={`project-visual visual-${project.theme}`}>
      {project.image ? (
        <img className="project-image" src={project.image} alt={project.imageAlt || `Screenshot of ${project.title}`} />
      ) : project.previewStyle === "browser" ? (
        <div className="visual-browser">
          <div className="browser-bar">
            <span />
            <span />
            <span />
            <small>project-preview</small>
          </div>
          <div className="browser-content">
            <div className="preview-label">A PROJECT, IN PROGRESS</div>
            <div className="preview-heading">
              Add your project image
              <br />
              and details in JSON.
            </div>
            <div className="preview-button" />
            <div className="preview-block" />
          </div>
        </div>
      ) : (
        <>
          <div className="visual-orb" />
          <div className="visual-spark" aria-hidden="true">✳</div>
          <div className="visual-note">
            <span>MADE TO</span>
            <strong>
              Add your
              <br />
              project image.
            </strong>
            <span>PROJECT {number} ↗</span>
          </div>
        </>
      )}
      <span className="visual-index">PROJECT {number}</span>
    </div>
  );
}

function ProjectCard({ project, number, featured = false }) {
  const projectTags = [...(project.technologies ?? []), project.role].filter(Boolean);
  const projectUrl = project.liveUrl || project.sourceUrl || "#contact";
  const projectLinkLabel = project.liveUrl
    ? `View ${project.title} live project`
    : project.sourceUrl
      ? `View ${project.title} source code`
      : `Ask about ${project.title}`;

  return (
    <article className={`project-card ${featured ? "project-feature" : ""}`}>
      <ProjectVisual project={project} number={number} />
      <div className="project-meta">
        <div>
          <p className="project-type">{project.category}</p>
          <h3>{project.title}</h3>
        </div>
        <a className="project-arrow" href={projectUrl} aria-label={projectLinkLabel}>
          ↗
        </a>
      </div>
      <p className="project-description">{project.description}</p>
      <div className="tag-list">
        {projectTags.map((tag) => <span key={tag}>{tag}</span>)}
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section className="work-section" id="work">
      <div className="section-shell work-shell">
        <SectionHeading>02 / SELECTED WORK</SectionHeading>
        <div className="work-title-row">
          <h2>
            Selected
            <br />
            <span className="serif-word">projects.</span>
          </h2>
          <p>A selection of academic and personal work. Project details can be added as they are ready.</p>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              number={String(index + 1).padStart(2, "0")}
              featured={index === 0}
            />
          ))}
        </div>
        <p className="work-note">
          <span aria-hidden="true">✳</span> Have a project in mind?{" "}
          <a href="#contact">Let’s make something useful.</a>
        </p>
      </div>
    </section>
  );
}

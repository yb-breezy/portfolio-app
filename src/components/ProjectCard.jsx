const formatDate = (d) =>
  new Date(d).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const ProjectCard = ({ project, index, onDelete }) => {
  return (
    <div
      className="project-card"
      style={{ animationDelay: `${index * 0.06}s` }}
    >
      <div className="project-number">
        {String(index + 1).padStart(2, "0")}
      </div>

      <div className="project-body">
        <div className="project-title">{project.title}</div>
        <div className="project-desc">{project.desc}</div>
      </div>

      <div className="project-meta">
        <div className="project-date">
          {formatDate(new Date(project.date))}
        </div>
        <button className="btn-delete" onClick={() => onDelete(project.id)}>
          Remove
        </button>
      </div>
    </div>
  );
};

export default ProjectCard;
import ProjectCard from "./ProjectCard";

const ProjectList = ({ projects, query, onDelete }) => {
  const filtered = projects.filter(
  (p) =>
    String(p.title).toLowerCase().includes(query?.toLowerCase() ?? '') ||
    String(p.desc).toLowerCase().includes(query?.toLowerCase() ?? '')
);

  if (filtered.length === 0) {
    return (
      <div className="empty-state">
        <span className="big-text">—</span>
        <p>{query ? "No matches found" : "No projects yet. Add one."}</p>
      </div>
    );
  }

  return (
    <div className="projects-grid">
      {filtered.map((project, i) => (
        <ProjectCard
          key={project.id}
          project={project}
          index={i}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default ProjectList;
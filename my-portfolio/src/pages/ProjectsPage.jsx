import { projects } from "../data/projectsData";
import ProjectCard from "../Components/ProjectCard/ProjectCard";

function ProjectsPage() {
  return (
    <div className="projectsCards">
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          {...project}
        />
      ))}
    </div>
  );
}

export default ProjectsPage;
import React from "react";
import "./ProjectCard.css";

const ProjectCard = (props) => {
  const { title, description, techStack, githubUrl, liveUrl, image } = props;

  return (
    <div className="card">
      {image && <img src={image} alt={title} className="card-image" />}

      <h3>{title}</h3>

      <p>{description}</p>

      <div className="tech-container">
        {techStack && techStack.map((tech, index) => (
          <span key={index} className="tech-badge">
            {tech}
          </span>
        ))}
      </div>

      <div className="button-container">
        {githubUrl && (
          <a href={githubUrl} target="_blank" rel="noopener noreferrer">
            <button className="github-btn">GitHub</button>
          </a>
        )}

        {liveUrl && (
          <a href={liveUrl} target="_blank" rel="noopener noreferrer">
            <button className="live-btn">Live Demo</button>
          </a>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;
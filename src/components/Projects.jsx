import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import projects from '../data/projects';
import ProjectArtwork from './ProjectArtwork';

const filters = ['All work', 'Backend', 'Web', 'Mobile'];

const getCategory = (project) => {
  if (project.techStack.includes('Flutter')) return 'Mobile';
  if (['Golang', 'Lumen'].some((technology) => project.techStack.includes(technology))) return 'Backend';
  return 'Web';
};

const Projects = () => {
  const [filter, setFilter] = useState('All work');
  const filteredProjects = filter === 'All work'
    ? projects
    : projects.filter((project) => getCategory(project) === filter);

  return (
    <section id="projects" className="section page-width">
      <div className="projects-intro">
        <div>
          <p className="section-kicker">Selected work / 03</p>
          <h2 className="section-heading">A few things<br /><em>made with care.</em></h2>
        </div>
        <p className="projects-intro-copy">
          A selection of products and systems built across backend engineering, e-commerce, and mobile.
        </p>
      </div>
      <div className="project-filters" aria-label="Filter projects">
        {filters.map((item) => (
          <button
            type="button"
            className={`filter-button${filter === item ? ' is-active' : ''}`}
            onClick={() => setFilter(item)}
            aria-pressed={filter === item}
            key={item}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="projects-grid">
        {filteredProjects.map((project, index) => (
          <article className="project-card" key={project.id}>
            <Link to={`/project/${project.id}`} aria-label={`Read about ${project.name}`}>
              <ProjectArtwork project={project} index={index} />
              <div className="project-content">
                <div className="project-meta">
                  <span>{getCategory(project)} / {project.period}</span>
                  <span>{String(project.id).padStart(2, '0')}</span>
                </div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="project-bottom">
                  <div className="project-tags">
                    {project.techStack.slice(0, 3).map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                    {project.techStack.length > 3 && <span>+{project.techStack.length - 3}</span>}
                  </div>
                  <span className="project-open">Read more ↗</span>
                </div>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projects;

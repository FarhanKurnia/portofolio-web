import React, { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import projects from '../data/projects';
import ProjectArtwork from './ProjectArtwork';

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projects.find((item) => item.id === Number(id));

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [id]);

  if (!project) {
    return (
      <main className="not-found page-width">
        <div>
          <p className="section-kicker">That page doesn’t exist</p>
          <h1>Project not found.</h1>
          <button type="button" className="button-primary" onClick={() => navigate('/')}>
            Back to portfolio <span aria-hidden="true">↗</span>
          </button>
        </div>
      </main>
    );
  }

  const hasLiveDemo = project.liveDemo && project.liveDemo !== '#';
  return (
    <main className="project-detail page-width">
      <Link to="/#projects" className="back-link">← Back to selected work</Link>
      <ProjectArtwork project={project} detail />
      <p className="section-kicker">Project / {project.period}</p>
      <h1 className="detail-title">{project.name}</h1>
      <div className="detail-grid">
        <div>
          <p className="detail-description">{project.description}</p>
          <div className="detail-links">
            {hasLiveDemo && (
              <a href={project.liveDemo} target="_blank" rel="noreferrer">Visit live project ↗</a>
            )}
            {project.repositories.map((repository) => (
              <a key={repository.url} href={repository.url} target="_blank" rel="noreferrer">
                {repository.label} ↗
              </a>
            ))}
          </div>
        </div>
        <aside className="detail-tech">
          <h2>Built with</h2>
          <ul>{project.techStack.map((technology) => <li key={technology}>{technology}</li>)}</ul>
        </aside>
      </div>
    </main>
  );
};

export default ProjectDetail;

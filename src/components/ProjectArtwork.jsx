import React from 'react';

const palettes = [
  { background: '#d9d3c3', foreground: '#39392f' },
  { background: '#d5ddd1', foreground: '#344033' },
  { background: '#e8d2c3', foreground: '#67422f' },
  { background: '#d5d9df', foreground: '#3b4656' },
  { background: '#e4dfc9', foreground: '#625a31' },
  { background: '#d8d0d5', foreground: '#4c3947' },
];

const ProjectArtwork = ({ project, index = project.id - 1, detail = false }) => {
  const palette = palettes[(project.id - 1) % palettes.length];
  return (
    <div
      className={`project-artwork${detail ? ' detail-artwork' : ''}`}
      style={{ '--art-bg': palette.background, '--art-ink': palette.foreground }}
      aria-hidden="true"
    >
      <span className="artwork-index">FK / {String(index + 1).padStart(2, '0')}</span>
      <span className="artwork-title">{project.name}</span>
    </div>
  );
};

export default ProjectArtwork;

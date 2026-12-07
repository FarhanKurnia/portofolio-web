import React from 'react';
import HeroScene from './HeroScene';

const Home = () => {
  return (
    <section id="home" className="hero page-width">
      <div className="hero-copy">
        <p className="eyebrow">Technical project manager · software engineer · Yogyakarta</p>
        <h1 className="hero-title">
          <span>Farhan</span>
          <span><em>Kurnia.</em></span>
        </h1>
        <p className="hero-description">
          I bridge product intent and engineering execution, grounded in building
          <strong> reliable backend systems</strong> with Go, Laravel, and Kafka.
        </p>
        <div className="hero-actions">
          <a className="button-primary" href="#projects">Explore selected work <span aria-hidden="true">↘</span></a>
          <a
            className="text-link"
            href={`${import.meta.env.BASE_URL}Resume-Project-Manager-ETS-ENG.docx.pdf`}
            download="Farhan-Kurnia-Ragil-Syahputra-CV.pdf"
          >
            Download résumé <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="hero-footnote">
          <span className="availability">Open to meaningful projects</span>
          <span>Delivery · Go · Kafka</span>
        </div>
      </div>
      <div className="hero-visual" aria-label="Abstract 3D visualization of interconnected systems">
        <HeroScene />
        <span className="scene-label scene-label--top">Software Engineer</span>
        <span className="scene-label scene-label--bottom">Project Manager</span>
        <span className="scene-index">YOG / ID</span>
      </div>
      <div className="intro-strip" aria-label="Introduction">
        <span>Independent thinking, dependable engineering</span>
        <span>Scroll to explore ↓</span>
      </div>
    </section>
  );
};

export default Home;

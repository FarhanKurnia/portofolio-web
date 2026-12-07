import React from 'react';
import Cocard from './Cocard';

const About = () => {
  return (
    <section id="about" className="section page-width">
      <p className="section-kicker">A little about me / 01</p>
      <h2 className="section-heading">Good systems start with <em>good questions.</em></h2>
      <div className="about-grid">
        <div>
          <div className="portrait-wrap">
            <Cocard />
          </div>
          <p className="portrait-caption">Technical project manager · Yogyakarta</p>
        </div>
        <div className="about-copy">
          <p className="about-lead">
            I’m Farhan Kurnia, a technical project manager and software engineer grounded in backend systems.
          </p>
          <p>
            At Badan Sistem Informasi - Universitas Islam Indonesia, I lead Agile delivery across backend and frontend teams, translating institutional
            needs into clear requirements and technical backlogs. My hands-on engineering background spans
            Go, Laravel/Lumen, Angular, and Kafka-driven services—including a database optimization from
            about 60 seconds to 3.
          </p>
          <p>
            I earned a Bachelor of Computer Science from Universitas Teknologi Digital Indonesia
            (2019–2023), with a 3.85/4.00 GPA. Before software engineering, I spent six years in ISP support,
            building a practical foundation in reliability and production troubleshooting.
          </p>
          <div className="about-stats" aria-label="Background">
            <div><span className="stat-number">3.85</span><span className="stat-label">GPA / 4.00</span></div>
            <div><span className="stat-number">10 yrs</span><span className="stat-label">Work experience</span></div>
            <div><span className="stat-number">2023</span><span className="stat-label">University graduate</span></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

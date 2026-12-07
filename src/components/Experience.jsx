import React from 'react';

const experiences = [
  {
    role: 'Project Manager',
    organization: 'Badan Sistem Informasi — Universitas Islam Indonesia',
    duration: 'Aug 2026 — Present',
    description: 'Lead Agile planning and delivery across backend and frontend teams. Translate institutional requirements into PRDs, user stories, and technical backlogs; balance scope, timelines, feasibility, and stakeholder expectations while improving team workflows.',
  },
  {
    role: 'Software Engineer',
    organization: 'Badan Sistem Informasi — Universitas Islam Indonesia',
    duration: 'Jan — Jul 2026',
    description: 'Expanded from backend work into full-stack delivery with Go, Laravel, and Angular. Built responsive interfaces integrated with REST APIs and delivered a stateless data-masking tool for safer staging and testing data.',
  },
  {
    role: 'Backend Developer',
    organization: 'Badan Sistem Informasi — Universitas Islam Indonesia',
    duration: 'Oct 2023 — Dec 2025',
    description: 'Built Go and Laravel/Lumen services behind a centralized gateway, using Kafka to synchronize academic and financial data. Reduced a query from ~60 seconds to ~3 seconds, migrated a Python cron service to Go, and supported production reliability.',
  },
  {
    role: 'Web Developer · Freelance',
    organization: 'Habbie Aromatic',
    duration: 'Jul — Sep 2023',
    description: 'Delivered a live Laravel e-commerce platform for a client, covering product and order administration, checkout, and automated payment updates through Midtrans.',
  },
  {
    role: 'IT Helpdesk Officer',
    organization: 'CitraNet — PT Jembatan Citra Nusantara',
    duration: 'Aug 2017 — Sep 2023',
    description: 'Supported ISP operations at high volume, investigating network incidents and coordinating with network and engineering teams to restore service.',
  },
];

const Experience = () => (
  <section id="experience" className="section page-width">
    <p className="section-kicker">The path so far / 04</p>
    <h2 className="section-heading">Built on a foundation<br /><em>of solving real problems.</em></h2>
    <div className="experience-list">
      {experiences.map((experience) => (
        <article className="experience-item" key={`${experience.role}-${experience.duration}`}>
          <span className="experience-date">{experience.duration}</span>
          <div>
            <h3 className="experience-role">{experience.role}</h3>
            <p className="experience-organization">{experience.organization}</p>
          </div>
          <p className="experience-description">{experience.description}</p>
        </article>
      ))}
    </div>
  </section>
);

export default Experience;

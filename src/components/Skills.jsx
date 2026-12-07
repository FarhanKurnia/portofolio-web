import React from 'react';
import skills from '../data/skills';

const Skills = () => {
  const groups = [
    { title: 'Backend & data', items: skills.backend },
    { title: 'Frontend', items: skills.frontend },
    { title: 'Project delivery', items: skills.projectDelivery },
    { title: 'Tools & operations', items: skills.tools },
  ];

  return (
    <section id="skills" className="section skills-section">
      <div className="page-width">
        <p className="section-kicker">What I work with / 02</p>
        <h2 className="section-heading">Tools are useful.<br /><em>Judgment matters more.</em></h2>
        <div className="skills-grid">
          {groups.map((group) => (
            <div className="skill-group" key={group.title}>
              <h3>{group.title}</h3>
              <div className="skill-list">
                {group.items.map((skill) => <span className="skill-tag" key={skill}>{skill}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

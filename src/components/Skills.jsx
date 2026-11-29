import { config } from '../config';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    { title: 'Languages', skills: config.skills.languages },
    { title: 'Frameworks', skills: config.skills.frameworks },
    { title: 'Databases', skills: config.skills.databases },
    { title: 'Tools', skills: config.skills.tools },
    { title: 'ML & Data', skills: config.skills.mlTools }
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="section-container">
        <div className="section-shell skills-shell">
          <div className="skills-inner">
            <div className="section-header">
              <h2 className="section-title">Skills & Technologies</h2>
            </div>

            <div className="skills-grid">
              {skillCategories.map((category) => (
                <div key={category.title} className="glass-card skill-category">
                  <h3 className="category-title">{category.title}</h3>
                  <div className="skill-tags">
                    {category.skills.map((skill) => (
                      <span key={skill} className="skill-tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="glass-card learning-panel">
              <div>
                <h3 className="learning-title">What I’m learning</h3>
              </div>
              <div className="learning-list">
                {config.skills.currentlyLearning.map((item) => (
                  <span key={item} className="pill-tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;

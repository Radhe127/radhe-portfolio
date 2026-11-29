import { FiCode, FiCpu, FiLayout, FiTrendingUp } from 'react-icons/fi';
import { config } from '../config';
import './About.css';

const icons = [FiCode, FiCpu, FiLayout, FiTrendingUp];

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="section-container">
        <div className="section-shell about-shell">
          <div className="about-inner">
            <div className="section-header">
              <h2 className="section-title">{config.about.title}</h2>
            </div>

            <div className="about-grid">
              <div className="glass-card about-story">
                {config.about.description.split('\n\n').map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}

                <div className="about-focus-pills">
                  {config.about.focusAreas.map((item) => (
                    <span key={item} className="pill-tag">{item}</span>
                  ))}
                </div>
              </div>

              <div className="about-highlights-grid">
                {config.about.highlights.map((highlight, index) => {
                  const Icon = icons[index] || FiCode;
                  return (
                    <div key={highlight} className="glass-card highlight-card">
                      <div className="highlight-icon">
                        <Icon />
                      </div>
                      <span>{highlight}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

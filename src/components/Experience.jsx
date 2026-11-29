import { config } from '../config';
import './Experience.css';

export default function Experience() {
  return (
    <section id="experience" className="experience-section" aria-labelledby="experience-title">
      <div className="section-container experience-layout">
        <h2 id="experience-title" className="section-title">Experience &amp; <em>education.</em></h2>

        <div className="experience-list">
          {config.experiences.map(({ position, company, description, period, achievements }) => (
            <article key={position} className="experience-item">
              <div className="experience-role">
                <p>{company}</p>
                <h3>{position}</h3>
                {period && <span>{period}</span>}
              </div>
              <div className="experience-details">
                <p>{description}</p>
                {achievements.length > 0 && (
                  <ul>{achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}</ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import { config } from '../config';
import './Skills.css';

const skillCategories = [
  ['Languages', config.skills.languages],
  ['Frameworks', config.skills.frameworks],
  ['Databases', config.skills.databases],
  ['AI & data', config.skills.mlTools],
  ['Tools & deployment', config.skills.tools]
];

export default function Skills() {
  return (
    <section id="skills" className="skills-section" aria-labelledby="skills-title">
      <div className="section-container skills-layout">
        <h2 className="section-title" id="skills-title">Skills &amp; <em>technologies.</em></h2>
        <dl className="skills-list">
          {skillCategories.map(([category, skills]) => (
            <div key={category}>
              <dt>{category}</dt>
              <dd>{skills.join(' · ')}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

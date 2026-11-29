import { FiCode, FiCpu, FiLayout, FiTrendingUp } from 'react-icons/fi';
import { config } from '../config';
import './About.css';

const icons = [FiCode, FiCpu, FiLayout, FiTrendingUp];

export default function About() {
  return (
    <section id="about" className="about-section" aria-labelledby="about-title">
      <div className="section-container about-grid">
        <div className="about-story">
          <h2 className="section-title" id="about-title">From API to <em>interface.</em></h2>
          {config.about.description.split('\n\n').map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>

        <ul className="about-highlights" aria-label="Engineering focus">
          {config.about.highlights.map((highlight, index) => {
            const Icon = icons[index] || FiCode;
            return (
              <li key={highlight}>
                <span className="about-icon"><Icon aria-hidden="true" /></span>
                <span>{highlight}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

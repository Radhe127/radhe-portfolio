import { FiGithub, FiLinkedin, FiMail, FiMapPin, FiMessageCircle, FiFileText } from 'react-icons/fi';
import { config } from '../config';
import { profilePrompts } from '../portfolioGuide';
import './Hero.css';

export default function Hero({ onOpenChat }) {
  const prompts = [profilePrompts[0], ...config.projects.slice(0, 2).map((project) => project.question)];

  return (
    <section id="home" className="hero-section">
      <div className="section-container hero-container">
        <div className="hero-grid">
          <div className="hero-copy glass-card">
            <p className="hero-greeting">{config.developer.title}</p>
            <h1 className="hero-name">
              <span>{config.developer.fullName}</span>
            </h1>
            <p className="hero-subtitle">{config.developer.description}</p>

            <div className="hero-meta">
              <span className="pill-tag"><FiMapPin aria-hidden="true" /> {config.developer.location}</span>
              <span className="pill-tag">{config.developer.education}</span>
            </div>

            <div className="hero-cta">
              <a href="#projects" className="btn btn-primary">View projects</a>
              <a href={config.contact.resumeRequest} className="btn btn-outline">
                <FiFileText aria-hidden="true" /> Request résumé
              </a>
            </div>

            <div className="hero-social-row">
              <div className="hero-social">
                <a href={config.contact.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <FiGithub aria-hidden="true" />
                </a>
                <a href={config.contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <FiLinkedin aria-hidden="true" />
                </a>
                <a href={`mailto:${config.contact.email}`} aria-label="Email">
                  <FiMail aria-hidden="true" />
                </a>
              </div>
              <p className="hero-availability">{config.developer.availability}</p>
            </div>
          </div>

          <aside className="glass-card hero-assistant" aria-labelledby="hero-assistant-title">
            <span className="hero-assistant-icon"><FiMessageCircle aria-hidden="true" /></span>
            <h2 id="hero-assistant-title">Ask about me or my work</h2>
            <p>Learn about my background, experience, and how my projects work.</p>
            <div className="hero-prompts" role="group" aria-label="Suggested questions">
              {prompts.map((question) => (
                <button type="button" aria-haspopup="dialog" key={question} onClick={() => onOpenChat(question)}>
                  {question}
                </button>
              ))}
            </div>
            <button type="button" className="btn btn-outline" aria-haspopup="dialog" onClick={() => onOpenChat()}>
              Open portfolio assistant
            </button>
          </aside>
        </div>
      </div>
    </section>
  );
}

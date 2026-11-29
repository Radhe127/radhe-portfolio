import { useEffect, useRef } from 'react';
import { FiGithub, FiLinkedin, FiMail, FiMapPin, FiMessageCircle } from 'react-icons/fi';
import { config } from '../config';
import './Hero.css';

export default function Hero({ onOpenChat }) {
  const heroRef = useRef(null);
  const prompts = config.projects.filter((project) => project.question).slice(0, 3);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) entry.target.classList.add('animate');
      },
      { threshold: 0.15 }
    );

    observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="home" className="hero-section" ref={heroRef}>
      <div className="section-container hero-container">
        <div className="hero-grid">
          <div className="hero-copy glass-card reveal-target">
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
              <a href={`mailto:${config.contact.email}`} className="btn btn-outline">Contact me</a>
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

          <aside className="glass-card hero-assistant reveal-target" aria-labelledby="hero-assistant-title">
            <span className="hero-assistant-icon"><FiMessageCircle aria-hidden="true" /></span>
            <h2 id="hero-assistant-title">Ask about my work</h2>
            <p>Explore how my projects work, from model inference to API design.</p>
            <div className="hero-prompts" role="group" aria-label="Suggested questions">
              {prompts.map((project) => (
                <button type="button" aria-haspopup="dialog" key={project.id} onClick={() => onOpenChat(project.question)}>
                  {project.question}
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

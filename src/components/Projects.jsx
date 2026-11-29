import { useEffect, useRef, useState } from 'react';
import { FiGithub, FiMessageCircle } from 'react-icons/fi';
import { config } from '../config';
import './Projects.css';

const categories = ['All', ...new Set(config.projects.map((project) => project.category))];

export default function Projects({ onOpenChat }) {
  const projectsRef = useRef(null);
  const [filter, setFilter] = useState('All');
  const projects = filter === 'All'
    ? config.projects
    : config.projects.filter((project) => project.category === filter);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) entry.target.classList.add('animate');
      },
      { threshold: 0.05 }
    );

    observer.observe(projectsRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="projects-section" ref={projectsRef}>
      <div className="section-container">
        <div className="section-shell projects-shell">
          <div className="projects-inner">
            <div className="section-header reveal-target">
              <h2 className="section-title">Selected projects</h2>
            </div>

            <div className="filter-buttons reveal-target" role="group" aria-label="Filter projects">
              {categories.map((category) => (
                <button
                  type="button"
                  key={category}
                  className={`filter-btn ${filter === category ? 'active' : ''}`}
                  aria-pressed={filter === category}
                  onClick={() => setFilter(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="projects-grid reveal-target">
              {projects.map((project) => (
                <article key={project.id} className={`glass-card project-card${project.leading ? ' project-card-lead' : ''}`}>
                  {project.image && (
                    <div className="project-image-wrap">
                      <img src={project.image} alt="" loading="lazy" className="project-image" />
                    </div>
                  )}

                  <div className="project-content">
                    <p className="project-category">{project.category}</p>
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-description">{project.description}</p>
                    {project.implementation && <p className="project-implementation">{project.implementation}</p>}

                    <ul className="project-tech" aria-label="Technologies">
                      {project.technologies.map((tech) => (
                        <li key={tech} className="tech-tag">{tech}</li>
                      ))}
                    </ul>

                    <div className="project-links">
                      <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`Source code for ${project.title}`}>
                        <FiGithub aria-hidden="true" /> Source code
                      </a>
                      {project.demo && (
                        <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label={`Demo for ${project.title}`}>
                          Demo
                        </a>
                      )}
                      {project.question && (
                        <button type="button" aria-haspopup="dialog" aria-label={`Ask about ${project.title}`} onClick={() => onOpenChat(project.question)}>
                          <FiMessageCircle aria-hidden="true" /> Ask AI
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="projects-footer reveal-target">
              <a href={config.contact.github} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                <FiGithub aria-hidden="true" /> More on GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { FiActivity, FiCode, FiDatabase, FiFileText, FiGithub, FiMessageCircle, FiServer, FiShield } from 'react-icons/fi';
import { config } from '../config';
import './Projects.css';

const categories = ['All', ...new Set(config.projects.map((project) => project.category))];

const workflows = {
  'research-assistant': {
    label: 'Portfolio chat API',
    route: 'POST /api/portfolio/chat',
    steps: [
      { Icon: FiMessageCircle, title: 'Visitor question', detail: 'Portfolio chat' },
      { Icon: FiDatabase, title: 'Project context', detail: 'Public project notes' },
      { Icon: FiServer, title: 'Generated reply', detail: 'Spring AI · NVIDIA NIM' }
    ]
  },
  'ai-interview': {
    label: 'Interview evaluation',
    steps: [
      { Icon: FiFileText, title: 'Résumé', detail: 'Extract experience' },
      { Icon: FiMessageCircle, title: 'Interview', detail: 'Generate questions' },
      { Icon: FiActivity, title: 'Scorecard', detail: 'Evaluate answers' }
    ]
  },
  'land-registry': {
    label: 'Ownership workflow',
    steps: [
      { Icon: FiFileText, title: 'Register', detail: 'Record properties' },
      { Icon: FiShield, title: 'Verify', detail: 'Check access and ownership' },
      { Icon: FiDatabase, title: 'Transfer', detail: 'Preserve ownership history' }
    ]
  }
};

function ProjectVisual({ project }) {
  if (project.image) {
    return (
      <div className="project-visual project-screenshot">
        <img src={project.image} width="1080" height="675" loading="lazy" decoding="async" alt={project.imageAlt || ""} />
      </div>
    );
  }

  if (project.id === 'sentiment-analysis') {
    return (
      <div className="project-visual project-metric" aria-hidden="true">
        <div className="metric-ring"><span>79%</span></div>
        <div className="metric-copy">
          <strong>Held-out accuracy</strong>
          <span>147 test records</span>
          <span>TF-IDF · Logistic regression</span>
        </div>
      </div>
    );
  }

  const workflow = workflows[project.id];
  if (!workflow) return null;
  const { label, route, steps } = workflow;
  return (
    <div className={`project-visual project-workflow workflow-${project.id}`} aria-hidden="true">
      <div className="workflow-window">
        <div className="workflow-header">
          <span>{label}</span>
          {route && <code>{route}</code>}
        </div>
        <div className="workflow-steps">
          {steps.map(({ Icon, title, detail }) => (
            <div className="workflow-step" key={title}>
              <Icon />
              <strong>{title}</strong>
              <span>{detail}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project, onOpenChat }) {
  return (
    <article className={`project-card${project.leading ? ' project-card-lead' : ''}${project.compact ? ' project-card-compact' : ''}`}>
      {!project.compact && <ProjectVisual project={project} />}

      <div className="project-content">
        <p className="project-category">{project.category}</p>
        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>
        {project.implementation && <p className="project-implementation">{project.implementation}</p>}

        <ul className="project-tech" aria-label="Technologies">
          {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>

        <div className="project-links">
          <a className="btn btn-outline" href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`Source code for ${project.title}`}>
            <FiGithub aria-hidden="true" /> Source code
          </a>
          {project.demo && (
            <a className="btn btn-outline" href={project.demo} target="_blank" rel="noopener noreferrer" aria-label={`${project.demoLabel || 'Demo'} for ${project.title}`}>
              {project.demoLabel || 'Demo'}
            </a>
          )}
          {project.question && (
            <button className="btn project-ask" type="button" aria-haspopup="dialog" aria-label={`Ask about ${project.title}`} onClick={() => onOpenChat(project.question)}>
              <FiMessageCircle aria-hidden="true" /> Ask about project
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects({ onOpenChat }) {
  const [filter, setFilter] = useState('All');
  const projects = filter === 'All'
    ? config.projects
    : config.projects.filter((project) => project.category === filter);

  return (
    <section id="projects" className="projects-section" aria-labelledby="projects-title">
      <div className="section-container">
        <div className="projects-header">
          <h2 className="section-title" id="projects-title">Selected <em>projects.</em></h2>
          <div className="filter-buttons" role="group" aria-label="Filter projects">
            {categories.map((category) => (
              <button key={category} type="button" className="filter-btn" aria-pressed={filter === category} onClick={() => setFilter(category)}>
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {projects.map((project) => <ProjectCard key={project.id} project={project} onOpenChat={onOpenChat} />)}
        </div>

        <div className="projects-footer">
          <a className="btn btn-outline" href={config.contact.github} target="_blank" rel="noopener noreferrer">
            <FiGithub aria-hidden="true" /> More on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

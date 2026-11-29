import { FiCode, FiFileText, FiMapPin, FiMessageCircle } from 'react-icons/fi';
import { config } from '../config';
import { profilePrompts } from '../portfolioGuide';
import './Hero.css';

const featuredStack = ['Java', 'Spring Boot', 'React', 'PostgreSQL', 'Spring AI', 'AWS EC2'];
const featuredQuestion = config.projects.find(({ leading }) => leading)?.question;
const questions = [featuredQuestion, profilePrompts[0]].filter(Boolean);

export default function Hero({ onOpenChat }) {
  return (
    <section id="home" className="hero-section" aria-labelledby="hero-title">
      <div className="section-container">
        <header className="hero-heading">
          <p className="hero-availability"><span aria-hidden="true" /> Open to software engineering internships</p>
          <h1 id="hero-title">
            {config.developer.fullName}
            <em className="display-accent">Java &amp; applied AI.</em>
          </h1>
        </header>

        <div className="hero-grid">
          <div className="hero-intro">
            <p><strong>Full-stack Java developer</strong> building Spring Boot APIs, React apps, and AI tools for research and interview practice.</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#projects"><FiCode aria-hidden="true" /> View projects</a>
              <a className="btn btn-outline" href={config.contact.resumeRequest}><FiFileText aria-hidden="true" /> Request résumé</a>
            </div>
          </div>

          <aside className="hero-guide" aria-labelledby="hero-guide-title">
            <div className="hero-guide-head">
              <span className="guide-icon"><FiMessageCircle aria-hidden="true" /></span>
              <div>
                <h2 id="hero-guide-title">Portfolio guide</h2>
                <p>Ask about my projects and experience.</p>
              </div>
            </div>

            <div className="guide-prompts" role="group" aria-label="Suggested questions">
              {questions.map((question) => (
                <button key={question} type="button" aria-haspopup="dialog" onClick={() => onOpenChat(question)}>{question}</button>
              ))}
            </div>

            <button type="button" className="btn guide-cta" aria-haspopup="dialog" onClick={() => onOpenChat()}>Open portfolio assistant</button>
          </aside>

          <div className="hero-details">
            <p className="hero-location"><FiMapPin aria-hidden="true" /> {config.developer.location}</p>
            <p>{config.developer.education.replace(' • ', ' at ')}.</p>
            <a href="#experience">Experience &amp; education</a>
          </div>
        </div>

        <ul className="hero-stack" aria-label="Core technologies">
          {featuredStack.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
      </div>
    </section>
  );
}

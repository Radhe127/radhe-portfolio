import { FiGithub, FiLinkedin } from 'react-icons/fi';
import { config } from '../config';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="section-container footer-layout">
        <p>© {new Date().getFullYear()} {config.developer.fullName}</p>
        <nav className="footer-social" aria-label="Social links">
          <a href={config.contact.github} target="_blank" rel="noopener noreferrer">
            <FiGithub aria-hidden="true" /> GitHub
          </a>
          <a href={config.contact.linkedin} target="_blank" rel="noopener noreferrer">
            <FiLinkedin aria-hidden="true" /> LinkedIn
          </a>
        </nav>
      </div>
    </footer>
  );
}

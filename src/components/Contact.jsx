import { FiFileText, FiMail } from 'react-icons/fi';
import { config } from '../config';
import './Contact.css';

export default function Contact() {
  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-title">
      <div className="section-container contact-content">
        <h2 id="contact-title" className="section-title">Let&apos;s talk <em>engineering.</em></h2>
        <p>{config.contact.message}</p>
        <div className="contact-actions">
          <a href={`mailto:${config.contact.email}`} className="btn btn-primary"><FiMail aria-hidden="true" /> Email me</a>
          <a href={config.contact.resumeRequest} className="btn btn-outline"><FiFileText aria-hidden="true" /> Request résumé</a>
        </div>
      </div>
    </section>
  );
}

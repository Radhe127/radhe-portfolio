import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import PortfolioChat from './components/PortfolioChat';
import './App.css';

export default function App() {
  const [chatRequest, setChatRequest] = useState(null);
  const openChat = (question = '') => setChatRequest({ question });

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero onOpenChat={openChat} />
        <div className="page-stack">
          <Projects onOpenChat={openChat} />
          <About />
          <Skills />
          <Experience />
          <Contact />
        </div>
      </main>
      <Footer />
      <PortfolioChat openRequest={chatRequest} onOpen={openChat} onClose={() => setChatRequest(null)} />
    </>
  );
}

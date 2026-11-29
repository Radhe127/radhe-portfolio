import { useEffect, useRef, useState } from 'react';
import { FiMessageCircle, FiSend, FiX } from 'react-icons/fi';
import { config } from '../config';
import './PortfolioChat.css';

const endpoint = import.meta.env.VITE_PORTFOLIO_CHAT_URL?.trim();
const suggestedProjects = config.projects.filter((project) => project.question);
const maxQuestionLength = 500;

export default function PortfolioChat({ openRequest, onOpen, onClose }) {
  const dialogRef = useRef(null);
  const logRef = useRef(null);
  const inputRef = useRef(null);
  const closeRef = useRef(null);
  const requestRef = useRef(null);
  const [draft, setDraft] = useState('');
  const [turns, setTurns] = useState([]);
  const [pendingQuestion, setPendingQuestion] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!openRequest) return;

    if (openRequest.question) setDraft(openRequest.question);
    if (!dialog.open) dialog.showModal();
    (endpoint && !requestRef.current ? inputRef : closeRef).current?.focus();
  }, [openRequest]);

  useEffect(() => {
    const log = logRef.current;
    if (openRequest && log && (turns.length || pendingQuestion || error)) {
      log.scrollTop = log.scrollHeight;
    }
  }, [openRequest, turns, pendingQuestion, error]);

  useEffect(() => () => requestRef.current?.abort(), []);

  async function sendQuestion(event) {
    event.preventDefault();
    const question = draft.trim();
    if (!endpoint || !question || requestRef.current) return;

    const controller = new AbortController();
    requestRef.current = controller;
    const timeout = window.setTimeout(() => controller.abort(), 30_000);
    setDraft('');
    setError('');
    setPendingQuestion(question);

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question,
          previousQuestion: turns.at(-1)?.question || null
        }),
        signal: controller.signal,
        credentials: 'omit'
      });

      if (response.status === 429) {
        setError('The assistant is busy. Wait a moment, then try again.');
        setDraft(question);
        return;
      }
      if (!response.ok) throw new Error('Chat request failed');

      const data = await response.json();
      if (typeof data.answer !== 'string' || !data.answer.trim()) {
        throw new Error('The assistant returned an empty reply');
      }

      const projects = Array.isArray(data.projectIds)
        ? config.projects.filter((project) => data.projectIds.includes(project.id))
        : [];
      setTurns((previous) => [...previous, { question, answer: data.answer, projects }]);
    } catch {
      setDraft(question);
      setError('The assistant is unavailable right now. Try again or browse the project summaries.');
    } finally {
      window.clearTimeout(timeout);
      requestRef.current = null;
      setPendingQuestion('');
    }
  }

  function fillQuestion(question) {
    setDraft(question);
    inputRef.current?.focus();
  }

  return (
    <>
      <button type="button" className="portfolio-chat-launch btn btn-primary" onClick={() => onOpen()} aria-haspopup="dialog">
        <FiMessageCircle aria-hidden="true" /> Ask AI
      </button>

      <dialog
        ref={dialogRef}
        className="portfolio-chat"
        aria-labelledby="portfolio-chat-title"
        onClose={onClose}
        data-lenis-prevent
      >
        <div className="portfolio-chat-layout">
          <header className="portfolio-chat-header">
            <div>
              <h2 id="portfolio-chat-title">Portfolio assistant</h2>
              <p>Projects, architecture, and technology choices</p>
            </div>
            <button type="button" ref={closeRef} aria-label="Close assistant" className="chat-close" onClick={() => dialogRef.current.close()}>
              <FiX aria-hidden="true" />
            </button>
          </header>

          <div ref={logRef} className="portfolio-chat-body" data-lenis-prevent>
            {endpoint ? (
              <>
                {turns.length === 0 && !pendingQuestion && (
                  <div className="chat-suggestions">
                    <p>Start with a question or ask your own.</p>
                    {suggestedProjects.map((project) => (
                      <button type="button" key={project.id} onClick={() => fillQuestion(project.question)}>
                        {project.question}
                      </button>
                    ))}
                  </div>
                )}
                <div role="log" aria-label="Conversation" className="chat-log">
                  {turns.map((turn, index) => (
                    <div className="chat-turn" key={index}>
                      <p className="chat-message chat-message-user"><span>You</span>{turn.question}</p>
                      <div className="chat-message">
                        <span>Assistant</span>
                        <p>{turn.answer}</p>
                        {turn.projects.length > 0 && (
                          <ul className="chat-related" aria-label="Related source repositories">
                            {turn.projects.map((project) => (
                              <li key={project.id}>
                                <a href={project.github} target="_blank" rel="noopener noreferrer">{project.title}</a>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  ))}
                  {pendingQuestion && <p className="chat-message chat-message-user"><span>You</span>{pendingQuestion}</p>}
                </div>
                {pendingQuestion && <p role="status" className="chat-status">Looking up project details…</p>}
              </>
            ) : (
              <div className="chat-suggestions">
                <p>Live chat is currently unavailable. Explore the project repositories below.</p>
                {suggestedProjects.map((project) => (
                  <a href={project.github} key={project.id} target="_blank" rel="noopener noreferrer">{project.title}</a>
                ))}
              </div>
            )}

            {error && <p role="alert" className="chat-error">{error}</p>}
            {(!endpoint || error) && <a href="#projects" className="chat-project-link" onClick={() => dialogRef.current.close()}>Browse selected projects</a>}
          </div>

          {endpoint && (
            <form className="portfolio-chat-form" onSubmit={sendQuestion}>
              <label htmlFor="portfolio-chat-question">Your question</label>
              <div className="chat-input-row">
                <input
                  ref={inputRef}
                  id="portfolio-chat-question"
                  type="text"
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  maxLength={maxQuestionLength}
                  placeholder="Ask about a project…"
                  autoComplete="off"
                  readOnly={Boolean(pendingQuestion)}
                  required
                />
                <button type="submit" className="btn btn-primary chat-send" disabled={!draft.trim() || Boolean(pendingQuestion)} aria-label="Send question">
                  <FiSend aria-hidden="true" />
                </button>
              </div>
              <p>Ask about public project details.</p>
            </form>
          )}
        </div>
      </dialog>
    </>
  );
}

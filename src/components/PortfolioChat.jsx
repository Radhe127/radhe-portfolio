import { useEffect, useRef, useState } from 'react';
import { FiMessageCircle, FiSend, FiX } from 'react-icons/fi';
import { config } from '../config';
import { answerFromPortfolio, profilePrompts } from '../portfolioGuide';
import './PortfolioChat.css';

const endpoint = import.meta.env.VITE_PORTFOLIO_CHAT_URL?.trim();
const suggestions = [...profilePrompts, config.projects[0].question];
const maxQuestionLength = 500;
const launchLabel = endpoint ? 'Ask AI' : 'Ask about me';

export default function PortfolioChat({ openRequest, onOpen, onClose }) {
  const dialogRef = useRef(null);
  const logRef = useRef(null);
  const inputRef = useRef(null);
  const closeRef = useRef(null);
  const requestRef = useRef(null);
  const [draft, setDraft] = useState('');
  const [turns, setTurns] = useState([]);
  const [pendingQuestion, setPendingQuestion] = useState('');

  useEffect(() => {
    if (!openRequest) return;
    const dialog = dialogRef.current;
    if (openRequest.question && !requestRef.current) setDraft(openRequest.question);
    if (!dialog.open) dialog.showModal();
    closeRef.current?.focus();
  }, [openRequest]);

  useEffect(() => {
    const log = logRef.current;
    if (openRequest && log && (turns.length || pendingQuestion)) log.scrollTop = log.scrollHeight;
  }, [openRequest, turns, pendingQuestion]);

  useEffect(() => () => requestRef.current?.abort(), []);

  function addTurn(question, reply, source, status) {
    setTurns((previous) => [...previous, { question, ...reply, source, status }]);
  }

  async function sendQuestion(event) {
    event.preventDefault();
    const question = draft.trim();
    if (!question || requestRef.current) return;
    const previousQuestion = turns.at(-1)?.question || null;
    setDraft('');

    if (!endpoint) {
      addTurn(question, answerFromPortfolio(question, previousQuestion), 'Portfolio guide');
      return;
    }

    const controller = new AbortController();
    requestRef.current = controller;
    const timeout = window.setTimeout(() => controller.abort(), 30_000);
    setPendingQuestion(question);

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, previousQuestion }),
        signal: controller.signal,
        credentials: 'omit'
      });

      if (!response.ok) {
        const status = response.status === 429 ? 'Live AI is busy.' : 'Live AI is unavailable.';
        addTurn(question, answerFromPortfolio(question, previousQuestion), 'Portfolio guide', status);
        return;
      }

      const data = await response.json();
      if (typeof data.answer !== 'string' || !data.answer.trim()) throw new Error('Empty reply');

      const links = Array.isArray(data.projectIds)
        ? config.projects
            .filter(({ id }) => data.projectIds.includes(id))
            .map(({ title, github }) => ({ label: title, href: github }))
        : [];
      addTurn(question, { answer: data.answer, links }, 'AI assistant');
    } catch {
      addTurn(question, answerFromPortfolio(question, previousQuestion), 'Portfolio guide', 'Live AI is unavailable.');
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
      <button type="button" className="portfolio-chat-launch btn btn-primary" onClick={() => onOpen()} aria-haspopup="dialog" aria-label={launchLabel}>
        <FiMessageCircle aria-hidden="true" /> <span className="chat-launch-label">{launchLabel}</span>
      </button>

      <dialog ref={dialogRef} className="portfolio-chat" aria-labelledby="portfolio-chat-title" onClose={onClose}>
        <div className="portfolio-chat-layout">
          <header className="portfolio-chat-header">
            <div>
              <h2 id="portfolio-chat-title">Portfolio assistant</h2>
              <p>{endpoint ? 'Profile, projects, and technologies' : 'Portfolio guide · Answers from this site'}</p>
            </div>
            <button type="button" ref={closeRef} aria-label="Close assistant" className="chat-close" onClick={() => dialogRef.current.close()}>
              <FiX aria-hidden="true" />
            </button>
          </header>

          <div ref={logRef} className="portfolio-chat-body">
            {turns.length === 0 && !pendingQuestion && (
              <div className="chat-suggestions">
                <p>Start with a question or ask your own.</p>
                {suggestions.map((question) => (
                  <button type="button" key={question} onClick={() => fillQuestion(question)}>{question}</button>
                ))}
              </div>
            )}
            <div role="log" aria-label="Conversation" className="chat-log">
              {turns.map((turn, index) => (
                <div className="chat-turn" key={index}>
                  <p className="chat-message chat-message-user"><span>You</span>{turn.question}</p>
                  <div className="chat-message">
                    <span>{turn.source}</span>
                    {turn.status && <p className="chat-status">{turn.status}</p>}
                    <p>{turn.answer}</p>
                    {turn.links.length > 0 && (
                      <ul className="chat-related" aria-label="Related links">
                        {turn.links.map(({ label, href }) => (
                          <li key={href}>
                            {href.startsWith('#')
                              ? <a href={href} onClick={() => dialogRef.current.close()}>{label}</a>
                              : <a href={href} target={href.startsWith('mailto:') ? undefined : '_blank'} rel="noopener noreferrer">{label}</a>}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              ))}
              {pendingQuestion && <p className="chat-message chat-message-user"><span>You</span>{pendingQuestion}</p>}
            </div>
            {pendingQuestion && <p role="status" className="chat-status">Looking up portfolio details…</p>}
          </div>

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
                placeholder="Ask about Radheshyam or a project…"
                autoComplete="off"
                readOnly={Boolean(pendingQuestion)}
                required
              />
              <button type="submit" className="btn btn-primary chat-send" disabled={!draft.trim() || Boolean(pendingQuestion)} aria-label="Send question">
                <FiSend aria-hidden="true" />
              </button>
            </div>
          </form>
        </div>
      </dialog>
    </>
  );
}

import { useLayoutEffect, useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, Download, X } from "lucide-react";
import { IDENTITY, PROJECTS } from "./portfolioData.js";
import { getPortfolioReply } from "./portfolioReplies.js";

const prompts = ["What does he build?", "Chatbot demo", "Tech stack", "Is he available?"];

function ReplyActions({ actions, navigate, showProject }) {
  return (
    <div className="bit-references">
      {actions.map(({ label, href, project }) => {
        const item = PROJECTS.find(entry => entry.id === project);
        if (item) return <button type="button" key={label} aria-haspopup="dialog" onClick={() => showProject(item)}>
          {label} <ArrowUpRight size={13} />
        </button>;
        const external = href.startsWith("https://");
        const download = href === IDENTITY.resumeUrl;
        return <a key={label} href={href} target={external ? "_blank" : undefined}
          download={download} rel={external ? "noreferrer" : undefined}
          onClick={() => { if (!external && !download) navigate(); }}>
          {label} {download ? <Download size={13} /> : <ArrowUpRight size={13} />}
        </a>;
      })}
    </div>
  );
}

export default function PortfolioChat({ open, close, dismiss, navigate, showProject, onReply }) {
  const log = useRef(null);
  const input = useRef(null);
  const [draft, setDraft] = useState("");
  const [history, setHistory] = useState([]);
  const [pending, setPending] = useState("");

  useLayoutEffect(() => {
    if (open) log.current.scrollTop = 0;
  }, [history, pending, open]);

  // On mobile the keyboard can shrink the visual viewport without resizing
  // the page. Keep the composer visible and preserve the reader's position.
  useLayoutEffect(() => {
    const viewport = window.visualViewport;
    if (!open || !viewport) return;
    const guide = log.current.closest(".bit-guide");
    const fit = () => {
      const gap = Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop);
      guide.style.setProperty("--visible-height", viewport.height + "px");
      guide.style.setProperty("--keyboard-gap", gap + "px");
    };
    fit();
    viewport.addEventListener("resize", fit);
    viewport.addEventListener("scroll", fit);
    return () => {
      viewport.removeEventListener("resize", fit);
      viewport.removeEventListener("scroll", fit);
      guide.style.removeProperty("--visible-height");
      guide.style.removeProperty("--keyboard-gap");
    };
  }, [open]);

  async function ask(message) {
    const question = message.trim();
    if (!question || pending) return;
    setPending(question);
    if (input.current.value.trim() === question) setDraft("");
    let reply;
    try {
      reply = await getPortfolioReply(question, history);
    } catch {
      reply = { text: "I couldn’t get that answer. Try again or contact Harshit directly.",
        actions: [{ label: "Contact Harshit", href: "#contact" }] };
    }
    setHistory(previous => [...previous.slice(-19), { question, reply }]);
    setPending("");
    onReply();
  }

  if (!open) return null;
  return (
    <div className="bit-panel" role="dialog" aria-label="Chat with Bit" data-lenis-prevent="">
      <div className="bit-heading">
        <div><span>Bit / Portfolio assistant</span><strong>Ask about Harshit</strong></div>
        <button ref={dismiss} type="button" aria-label="Close chat" onClick={close}><X size={18} /></button>
      </div>

      <div className="bit-conversation" ref={log} role="log" aria-label="Conversation" aria-live="polite">
        <div className="bit-thread">
          <p className="bit-intro">Hi, I’m Bit. I can answer questions about Harshit using the details in his portfolio.</p>
          <div className="bit-prompts" aria-label="Suggested questions" role="group">
            {prompts.map(question => <button key={question} type="button" disabled={!!pending}
              onClick={() => ask(question)}>{question}</button>)}
          </div>
          {history.map(({ question, reply }, i) => (
            <div key={i} className="bit-exchange">
              <p className="bit-question">{question}</p>
              <div className="bit-answer">
                <p>{reply.text}</p>
                {reply.actions?.length > 0 && <ReplyActions actions={reply.actions} navigate={navigate} showProject={showProject} />}
              </div>
            </div>
          ))}
          {pending && <><p className="bit-question">{pending}</p><p role="status">Looking that up…</p></>}
        </div>
      </div>

      <form className="bit-compose" onSubmit={event => { event.preventDefault(); ask(draft); }}>
        <input ref={input} type="text" maxLength={360} autoComplete="off" enterKeyHint="send"
          value={draft} onChange={event => setDraft(event.target.value)}
          placeholder="Ask about Harshit…" aria-label="Ask about Harshit" />
        <button type="submit" aria-label="Send message" disabled={!draft.trim() || !!pending}><ArrowUp size={20} /></button>
      </form>
      <div className="bit-shortcuts">
        <a href="#projects" onClick={navigate}>Work</a>
        <a href={IDENTITY.resumeUrl} download><Download size={13} /> Resume</a>
        <a href="#contact" onClick={navigate}>Contact <ArrowUpRight size={13} /></a>
      </div>
    </div>
  );
}

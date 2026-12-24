import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Download, Sparkles, X } from "lucide-react";
import { createAvatar } from "@bible-strong/avatar-web";
import bitCharacter from "./bit.avatar.json";
import { IDENTITY, PROJECTS, SKILLS } from "./portfolioData.js";

const SECTION_GUIDE = {
  top: { state: "idle", tip: "Hey! I'm Bit — click me for a quick tour." },
  projects: { state: "curious", tip: "Click any project for the full case study." },
  services: { state: "coding", tip: "Clear scope, built in reviewable slices." },
  stack: { state: "computing", tip: "Every tool here shipped in real work." },
  about: { state: "proud", tip: "Based in Gwalior — building AI products." },
  credentials: { state: "searching", tip: "Click any scan to inspect certificates." },
  contact: { state: "happy", tip: "Have an idea? Drop a quick note." },
};

const QUICK_PROMPTS = [
  {
    id: "work",
    label: "What does Harshit build?",
    state: "proud",
    poke: "nod",
    answer: `Harshit builds practical AI features and full-stack web products — including NLP chatbots, RAG pipelines, and computer-vision apps (${PROJECTS.map((p) => p.name).join(", ")}).`,
    href: "#projects",
    cta: "Explore projects",
  },
  {
    id: "ai",
    label: "Show top AI project",
    state: "excited",
    poke: "bounce",
    answer: `${PROJECTS[1].name} is live on Railway — an NLP college-enquiry assistant using TF-IDF cosine similarity, NLTK entity extraction, and a structured knowledge base.`,
    href: PROJECTS[1].live,
    external: true,
    cta: "Open live app",
  },
  {
    id: "stack",
    label: "Core tech stack?",
    state: "coding",
    poke: "nod",
    answer: `Primary stack: ${SKILLS.programming.items.slice(0, 4).join(", ")} · AI/ML: ${SKILLS.aiml.items.slice(0, 5).join(", ")} · Web: React, Node.js, Express, Flask.`,
    href: "#stack",
    cta: "Jump to stack",
  },
  {
    id: "hire",
    label: "How to hire / contact?",
    state: "happy",
    poke: "bounce",
    answer: `${IDENTITY.availability}. Email directly at ${IDENTITY.email} or use the quick form below.`,
    href: "#contact",
    cta: "Go to contact",
  },
];

export default function Mascot() {
  const hostRef = useRef(null);
  const avatarRef = useRef(null);
  const panelRef = useRef(null);
  const tipMutedRef = useRef(false);
  const idleStateRef = useRef("idle");

  const [liveState, setLiveState] = useState("waking");
  const [tip, setTip] = useState("");
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [activePrompt, setActivePrompt] = useState(QUICK_PROMPTS[0]);
  const [reduced, setReduced] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  // Track reduced-motion changes
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e) => setReduced(e.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  // Mount @bible-strong/avatar-web procedural character
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    const controller = createAvatar(host, {
      character: bitCharacter,
      state: reduced ? "idle" : "waking",
      followPointer: !reduced,
      size: "100%",
      ariaLabel: "Bit, Harshit's animated portfolio assistant",
      onStateChange: (next) => {
        if (next) {
          idleStateRef.current = next;
          setLiveState(next);
        }
      },
    });

    avatarRef.current = controller;

    return () => {
      avatarRef.current = null;
      controller.destroy();
    };
  }, [reduced]);

  // Visitor & section reactions
  useEffect(() => {
    const avatar = avatarRef.current;
    if (!avatar || reduced) return undefined;

    let alive = true;
    let revertTimer;
    let tipTimer;
    let drowsyTimer;
    let sleepTimer;

    const showTip = (text, duration = 4200) => {
      if (!text || tipMutedRef.current) return;
      window.clearTimeout(tipTimer);
      setTip(text);
      tipTimer = window.setTimeout(() => alive && setTip(""), duration);
    };

    const triggerState = (stateName, duration = 0, pokeGesture = null) => {
      window.clearTimeout(revertTimer);
      const ok = avatar.setState(stateName);
      if (ok) {
        idleStateRef.current = stateName;
        setLiveState(stateName);
      }
      if (pokeGesture) avatar.poke(pokeGesture);
      if (duration > 0) {
        revertTimer = window.setTimeout(() => {
          if (!alive) return;
          avatar.setState("idle");
          idleStateRef.current = "idle";
          setLiveState("idle");
        }, duration);
      }
    };

    // Welcome tip once Bit finishes waking
    const welcomeTimer = window.setTimeout(() => {
      if (alive) showTip(SECTION_GUIDE.top.tip, 4400);
    }, 950);

    const onTheme = () => {
      const dark = document.documentElement.dataset.theme === "dark";
      triggerState(dark ? "drowsy" : "happy", 1800, "nod");
      showTip(dark ? "Night shift mode." : "Fresh paper palette.", 2600);
    };

    const onMood = (event) => {
      const nextMood = event.detail?.mood || "idle";
      const poke = event.detail?.bounce ? "bounce" : nextMood === "confused" ? "nod" : null;
      triggerState(nextMood, event.detail?.duration || 2400, poke);
      if (event.detail?.tip) showTip(event.detail.tip, 3600);
    };

    const onPointerOver = (event) => {
      if (event.target.closest?.(".hire-cta, .btn-primary")) {
        triggerState("excited", 0, "bounce");
        showTip("Ready when you are!", 2800);
      } else if (event.target.closest?.(".project-row")) {
        triggerState("curious", 0);
      }
    };

    const onPointerOut = (event) => {
      const fromCta = event.target.closest?.(".hire-cta, .btn-primary, .project-row");
      if (fromCta && !event.relatedTarget?.closest?.(".hire-cta, .btn-primary, .project-row")) {
        triggerState("idle");
      }
    };

    let lastSection = "top";
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const top = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!top) return;
        const id = top.target.id;
        if (id === lastSection) return;
        lastSection = id;
        const guide = SECTION_GUIDE[id];
        if (guide) {
          triggerState(guide.state, 2400);
          showTip(guide.tip, 4000);
        }
      },
      { threshold: 0.3 }
    );

    Object.keys(SECTION_GUIDE).forEach((id) => {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    });

    const resetIdle = () => {
      window.clearTimeout(drowsyTimer);
      window.clearTimeout(sleepTimer);
      if (idleStateRef.current === "sleeping" || idleStateRef.current === "drowsy") {
        triggerState("waking", 0, "nod");
      }
      drowsyTimer = window.setTimeout(() => {
        if (alive) triggerState("drowsy");
      }, 24000);
      sleepTimer = window.setTimeout(() => {
        if (alive) triggerState("sleeping");
      }, 30000);
    };

    document.addEventListener("portfolio-theme-change", onTheme);
    window.addEventListener("bit:mood", onMood);
    document.addEventListener("pointerover", onPointerOver);
    document.addEventListener("pointerout", onPointerOut);
    document.addEventListener("focusin", onPointerOver);
    document.addEventListener("focusout", onPointerOut);
    ["pointermove", "keydown", "wheel", "touchstart"].forEach((type) =>
      window.addEventListener(type, resetIdle, { passive: true })
    );
    resetIdle();

    return () => {
      alive = false;
      window.clearTimeout(welcomeTimer);
      window.clearTimeout(revertTimer);
      window.clearTimeout(tipTimer);
      window.clearTimeout(drowsyTimer);
      window.clearTimeout(sleepTimer);
      sectionObserver.disconnect();
      document.removeEventListener("portfolio-theme-change", onTheme);
      window.removeEventListener("bit:mood", onMood);
      document.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("pointerout", onPointerOut);
      document.removeEventListener("focusin", onPointerOver);
      document.removeEventListener("focusout", onPointerOut);
      ["pointermove", "keydown", "wheel", "touchstart"].forEach((type) =>
        window.removeEventListener(type, resetIdle)
      );
    };
  }, [reduced]);

  // Close floating assistant on Escape or outside click
  useEffect(() => {
    if (!assistantOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setAssistantOpen(false);
    };
    const onPointerDown = (e) => {
      if (!e.target.closest?.(".bit-companion")) {
        setAssistantOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [assistantOpen]);

  const handleMascotClick = () => {
    const avatar = avatarRef.current;
    if (avatar && !reduced) {
      avatar.setState(assistantOpen ? "idle" : "laughing");
      avatar.poke(assistantOpen ? "nod" : "spin");
      if (!assistantOpen) {
        window.setTimeout(() => {
          avatarRef.current?.setState("listening");
        }, 1400);
      }
    }
    setTip("");
    setAssistantOpen((open) => !open);
  };

  const handleQuickPrompt = (prompt) => {
    setActivePrompt(prompt);
    const avatar = avatarRef.current;
    if (avatar && !reduced) {
      avatar.setState("thinking");
      window.setTimeout(() => {
        avatarRef.current?.setState(prompt.state);
        avatarRef.current?.poke(prompt.poke);
      }, 260);
    }
  };

  const dismissTip = () => {
    tipMutedRef.current = true;
    setTip("");
  };

  return (
    <div className={`bit-companion${assistantOpen ? " is-open" : ""}`}>
      {assistantOpen && (
        <section
          ref={panelRef}
          className="bit-assistant-panel"
          role="dialog"
          aria-label="Bit floating portfolio assistant"
        >
          <header className="bit-assistant-head">
            <span className="bit-assistant-title">
              <Sparkles size={13} aria-hidden="true" />
              BIT // ASSISTANT
            </span>
            <span className="bit-assistant-state">{liveState}</span>
            <button
              type="button"
              className="bit-assistant-close"
              onClick={() => setAssistantOpen(false)}
              aria-label="Close Bit assistant"
            >
              <X size={15} />
            </button>
          </header>

          <div className="bit-assistant-chips" role="group" aria-label="Quick questions">
            {QUICK_PROMPTS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`bit-chip${activePrompt.id === item.id ? " is-active" : ""}`}
                onClick={() => handleQuickPrompt(item)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="bit-assistant-reply" aria-live="polite">
            <p>{activePrompt.answer}</p>
            <a
              href={activePrompt.href}
              target={activePrompt.external ? "_blank" : undefined}
              rel={activePrompt.external ? "noreferrer" : undefined}
              className="bit-reply-link"
              onClick={() => {
                if (!activePrompt.external) setAssistantOpen(false);
              }}
            >
              {activePrompt.cta} <ArrowUpRight size={13} />
            </a>
          </div>

          <footer className="bit-assistant-foot">
            <a href="#projects" onClick={() => setAssistantOpen(false)}>Work</a>
            <a href={IDENTITY.resumeUrl} download>
              <Download size={12} /> Resume
            </a>
            <a href="#contact" onClick={() => setAssistantOpen(false)}>Hire me</a>
          </footer>
        </section>
      )}

      {!reduced && tip && !assistantOpen && (
        <div className="bit-bubble" role="status" aria-live="polite">
          <span>{tip}</span>
          <button
            type="button"
            className="bit-bubble-close"
            onClick={dismissTip}
            aria-label="Hide Bit tip"
          >
            ×
          </button>
        </div>
      )}

      <button
        className={`bit-mascot bit-mascot--${reduced ? "idle" : liveState}`}
        type="button"
        aria-label={`Bit floating assistant (${liveState}). Click to open quick guide`}
        aria-expanded={assistantOpen}
        onClick={handleMascotClick}
      >
        <span className="bit-float-stage">
          <span ref={hostRef} className="bit-avatar-host" />
        </span>
        <span className="bit-ground-shadow" aria-hidden="true" />
      </button>
    </div>
  );
}

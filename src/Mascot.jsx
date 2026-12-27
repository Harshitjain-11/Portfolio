import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Download, X } from "lucide-react";
import { createAvatar } from "@bible-strong/avatar-web";
import { getThemedCharacters } from "./avatarCharacters.js";
import { IDENTITY, PROJECTS, SKILLS } from "./portfolioData.js";

const SECTION_GUIDE = {
  top: { state: "idle", tip: "Click for tour · Drag to move" },
  projects: { state: "curious", tip: "Open any project for case study" },
  services: { state: "coding", tip: "Scoped builds with clear delivery" },
  stack: { state: "computing", tip: "Tools shipped in production" },
  about: { state: "proud", tip: "Gwalior, IN · Applied AI + Web" },
  credentials: { state: "searching", tip: "Click any row to view scan" },
  contact: { state: "happy", tip: "Ready for new projects & roles" },
};

const QUICK_PROMPTS = [
  {
    id: "work",
    label: "What he builds",
    state: "proud",
    poke: "nod",
    answer: `Practical AI features and full-stack web products — NLP chatbots, RAG pipelines, and computer-vision apps (${PROJECTS.map((p) => p.name).join(", ")}).`,
    href: "#projects",
    cta: "View projects",
  },
  {
    id: "ai",
    label: "Live AI demo",
    state: "excited",
    poke: "bounce",
    answer: `${PROJECTS[1].name} is live on Railway — an NLP college-enquiry assistant using TF-IDF cosine similarity, NLTK entity extraction, and a structured knowledge base.`,
    href: PROJECTS[1].live,
    external: true,
    cta: "Open live app",
  },
  {
    id: "stack",
    label: "Tech stack",
    state: "coding",
    poke: "nod",
    answer: `Core: ${SKILLS.programming.items.slice(0, 4).join(", ")} · AI/ML: ${SKILLS.aiml.items.slice(0, 5).join(", ")} · Web: React, Node.js, Express, Flask.`,
    href: "#stack",
    cta: "See full stack",
  },
  {
    id: "hire",
    label: "Hire / Contact",
    state: "happy",
    poke: "bounce",
    answer: `${IDENTITY.availability}. Reach out at ${IDENTITY.email} or send a message below.`,
    href: "#contact",
    cta: "Contact Harshit",
  },
];

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

function getSavedCharacterId() {
  try {
    const saved = window.localStorage.getItem("portfolio-mascot-id");
    if (saved && ["bit", "orb", "node", "stealth"].includes(saved)) return saved;
  } catch {
    /* Ignore storage errors. */
  }
  return "bit";
}

function getCurrentTheme() {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

export default function Mascot() {
  const hostRef = useRef(null);
  const stageRef = useRef(null);
  const avatarRef = useRef(null);
  const tipMutedRef = useRef(false);
  const idleStateRef = useRef("idle");
  const dragRef = useRef({ active: false, moved: false, startX: 0, startY: 0, baseX: 0, baseY: 0 });

  const [theme, setTheme] = useState(getCurrentTheme);
  const [characterId, setCharacterId] = useState(getSavedCharacterId);
  const [liveState, setLiveState] = useState("waking");
  const [tip, setTip] = useState("");
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [activePrompt, setActivePrompt] = useState(QUICK_PROMPTS[0]);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [reduced, setReduced] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  const characters = useMemo(() => getThemedCharacters(theme), [theme]);
  const selectedEntry = characters.find((item) => item.id === characterId) || characters[0];

  // Track reduced-motion changes
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e) => setReduced(e.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  // Keep mascot colors synchronized with site dark/light theme
  useEffect(() => {
    const syncTheme = () => setTheme(getCurrentTheme());
    document.addEventListener("portfolio-theme-change", syncTheme);
    return () => document.removeEventListener("portfolio-theme-change", syncTheme);
  }, []);

  // Mount @bible-strong/avatar-web procedural character
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    const controller = createAvatar(host, {
      character: selectedEntry.character,
      state: reduced ? "idle" : "waking",
      followPointer: false,
      size: "100%",
      ariaLabel: `${selectedEntry.label}, Harshit's floating portfolio assistant`,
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
  }, [reduced, selectedEntry]);

  // Full-viewport mouse gaze tracking + subtle restrained tilt
  useEffect(() => {
    const avatar = avatarRef.current;
    if (!avatar || reduced) return undefined;

    let raf = 0;
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;

    const onPointerMove = (e) => {
      const vw = Math.max(1, window.innerWidth);
      const vh = Math.max(1, window.innerHeight);
      targetX = clamp((e.clientX / vw) * 2 - 1, -1, 1);
      targetY = clamp(-((e.clientY / vh) * 2 - 1), -1, 1);
    };

    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    const tick = () => {
      curX += (targetX - curX) * 0.14;
      curY += (targetY - curY) * 0.14;
      avatarRef.current?.setLookAt([Number(curX.toFixed(3)), Number(curY.toFixed(3))]);
      if (stageRef.current) {
        stageRef.current.style.setProperty("--bit-mx", `${(curX * 4.5).toFixed(2)}px`);
        stageRef.current.style.setProperty("--bit-my", `${(-curY * 3.5).toFixed(2)}px`);
        stageRef.current.style.setProperty("--bit-tilt", `${(curX * 3.5).toFixed(2)}deg`);
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [reduced, selectedEntry]);

  // Visitor & section reactions
  useEffect(() => {
    const avatar = avatarRef.current;
    if (!avatar || reduced) return undefined;

    let alive = true;
    let revertTimer;
    let tipTimer;
    let drowsyTimer;
    let sleepTimer;

    const showTip = (text, duration = 3800) => {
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

    const welcomeTimer = window.setTimeout(() => {
      if (alive) showTip(SECTION_GUIDE.top.tip, 4000);
    }, 1000);

    const onTheme = () => {
      const dark = getCurrentTheme() === "dark";
      triggerState(dark ? "drowsy" : "happy", 1600, "nod");
      showTip(dark ? "Dark mode active." : "Paper mode active.", 2400);
    };

    const onMood = (event) => {
      const nextMood = event.detail?.mood || "idle";
      const poke = event.detail?.bounce ? "bounce" : nextMood === "confused" ? "nod" : null;
      triggerState(nextMood, event.detail?.duration || 2200, poke);
      if (event.detail?.tip) showTip(event.detail.tip, 3200);
    };

    const onPointerOver = (event) => {
      if (event.target.closest?.(".hire-cta, .btn-primary")) {
        triggerState("excited", 0, "bounce");
        showTip("Let's build together.", 2500);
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
          triggerState(guide.state, 2200);
          showTip(guide.tip, 3600);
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
  }, [reduced, selectedEntry]);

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

  const handleButtonPointerDown = (e) => {
    if (e.button !== 0) return;
    dragRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      baseX: offset.x,
      baseY: offset.y,
    };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handleButtonPointerMove = (e) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    if (!dragRef.current.moved && Math.hypot(dx, dy) > 6) {
      dragRef.current.moved = true;
      setDragging(true);
      avatarRef.current?.setState("dragging");
    }
    if (dragRef.current.moved) {
      const maxLeft = -(window.innerWidth - 96);
      const maxTop = -(window.innerHeight - 96);
      setOffset({
        x: clamp(dragRef.current.baseX + dx, maxLeft, 12),
        y: clamp(dragRef.current.baseY + dy, maxTop, 12),
      });
    }
  };

  const handleButtonPointerUp = () => {
    if (!dragRef.current.active) return;
    const wasMoved = dragRef.current.moved;
    dragRef.current.active = false;
    if (wasMoved) {
      setDragging(false);
      avatarRef.current?.setState("idle");
      avatarRef.current?.poke("bounce");
    }
  };

  const handleMascotClick = () => {
    if (dragRef.current.moved) {
      dragRef.current.moved = false;
      return;
    }
    const avatar = avatarRef.current;
    if (avatar && !reduced) {
      avatar.setState(assistantOpen ? "idle" : "laughing");
      avatar.poke(assistantOpen ? "nod" : "spin");
      if (!assistantOpen) {
        window.setTimeout(() => {
          avatarRef.current?.setState("listening");
        }, 1200);
      }
    }
    setTip("");
    setAssistantOpen((open) => !open);
  };

  const handleCharacterChange = (nextId) => {
    setCharacterId(nextId);
    try {
      window.localStorage.setItem("portfolio-mascot-id", nextId);
    } catch {
      /* Ignore storage errors. */
    }
  };

  const handleQuickPrompt = (prompt) => {
    setActivePrompt(prompt);
    const avatar = avatarRef.current;
    if (avatar && !reduced) {
      avatar.setState("thinking");
      window.setTimeout(() => {
        avatarRef.current?.setState(prompt.state);
        avatarRef.current?.poke(prompt.poke);
      }, 240);
    }
  };

  const dismissTip = () => {
    tipMutedRef.current = true;
    setTip("");
  };

  return (
    <div
      className={`bit-companion${assistantOpen ? " is-open" : ""}${dragging ? " is-dragging" : ""}`}
      style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
    >
      {assistantOpen && (
        <section
          className="bit-assistant-panel"
          role="dialog"
          aria-label={`${selectedEntry.label} floating portfolio assistant`}
        >
          <header className="bit-assistant-head">
            <span className="bit-assistant-title">
              <span className="bit-assistant-dot" aria-hidden="true" />
              {`${selectedEntry.label.toUpperCase()} · ASSISTANT`}
            </span>
            <span className="bit-assistant-state">{liveState}</span>
            <button
              type="button"
              className="bit-assistant-close"
              onClick={() => setAssistantOpen(false)}
              aria-label="Close assistant"
            >
              <X size={14} />
            </button>
          </header>

          <div className="bit-character-switcher" role="group" aria-label="Choose mascot chassis">
            {characters.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`bit-char-pill${characterId === item.id ? " is-active" : ""}`}
                onClick={() => handleCharacterChange(item.id)}
              >
                <span className="bit-char-swatch" style={{ background: item.character.colors.body }} />
                {item.label}
              </button>
            ))}
          </div>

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

      {!reduced && tip && !assistantOpen && !dragging && (
        <div className="bit-bubble" role="status" aria-live="polite">
          <span>{tip}</span>
          <button
            type="button"
            className="bit-bubble-close"
            onClick={dismissTip}
            aria-label="Hide assistant tip"
          >
            ×
          </button>
        </div>
      )}

      <button
        className={`bit-mascot bit-mascot--${reduced ? "idle" : liveState}`}
        type="button"
        aria-label={`${selectedEntry.label} floating assistant (${liveState}). Drag to move or click to open`}
        aria-expanded={assistantOpen}
        onPointerDown={handleButtonPointerDown}
        onPointerMove={handleButtonPointerMove}
        onPointerUp={handleButtonPointerUp}
        onPointerCancel={handleButtonPointerUp}
        onClick={handleMascotClick}
      >
        <span className="bit-dock-frame" aria-hidden="true" />
        <span ref={stageRef} className="bit-float-stage">
          <span className="bit-float-bob">
            <span ref={hostRef} className="bit-avatar-host" />
          </span>
        </span>
      </button>
    </div>
  );
}

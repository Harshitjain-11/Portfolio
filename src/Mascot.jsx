import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { gsapDuration, gsapEase } from "./motion/tokens.js";

const MOODS = ["idle", "happy", "excited", "sleepy", "curious", "confused", "laughing"];

function Eye({ side, mood, blink }) {
  const x = side === "left" ? 88 : 152;
  if (blink || mood === "sleepy") return <path d={`M${x - 10} 124 Q${x} 128 ${x + 10} 124`} className="bit-eye-line" />;
  if (mood === "happy" || mood === "laughing") return <path d={`M${x - 10} 127 Q${x} 112 ${x + 10} 127`} className="bit-eye-line" />;
  const radius = mood === "excited" ? 12 : mood === "curious" && side === "right" ? 13 : 10;
  const angle = mood === "confused" ? (side === "left" ? -14 : 14) : 0;
  return (
    <g transform={`rotate(${angle} ${x} 122)`}>
      <ellipse cx={x} cy="123" rx={radius} ry={mood === "excited" ? 15 : 19} className="bit-eye" />
      {mood === "excited" && <circle cx={x - 2} cy="116" r="3" className="bit-eye-highlight" />}
    </g>
  );
}

export default function Mascot({ mood = "idle" }) {
  const rootRef = useRef(null);
  const bodyRef = useRef(null);
  const antennaRef = useRef(null);
  const [currentMood, setCurrentMood] = useState(MOODS.includes(mood) ? mood : "idle");
  const moodRef = useRef(currentMood);
  const [blink, setBlink] = useState(false);
  const [heroVisible, setHeroVisible] = useState(true);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero) return undefined;
    const observer = new IntersectionObserver(([entry]) => setHeroVisible(entry.isIntersecting), { threshold: 0.1 });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const body = bodyRef.current;
    const antenna = antennaRef.current;
    if (reduced || !body || !antenna) return undefined;
    const breath = gsap.to(body, { scaleY: 1.02, transformOrigin: "50% 100%", duration: gsapDuration.mascotBreath, ease: gsapEase.standard, yoyo: true, repeat: -1 });
    const wobble = gsap.to(antenna, { rotate: 5, transformOrigin: "50% 100%", duration: gsapDuration.mascotAntenna, ease: "sine.inOut", yoyo: true, repeat: -1 });
    return () => { breath.kill(); wobble.kill(); };
  }, [reduced]);

  useEffect(() => {
    if (reduced) return undefined;
    let alive = true;
    let timer;
    const setMood = (next, duration = 0) => {
      if (!MOODS.includes(next)) return;
      window.clearTimeout(timer);
      moodRef.current = next;
      setCurrentMood(next);
      if (duration) timer = window.setTimeout(() => alive && setMood("idle"), duration);
    };
    const onTheme = () => setMood(document.documentElement.dataset.theme === "dark" ? "sleepy" : "happy", 1500);
    const onMood = (event) => {
      setMood(event.detail?.mood || "idle", 1800);
      if (event.detail?.bounce && bodyRef.current) gsap.fromTo(bodyRef.current, { y: 0 }, { y: -9, yoyo: true, repeat: 1, duration: gsapDuration.mascotReaction, ease: gsapEase.entrance });
    };
    const onHireOver = (event) => { if (event.target.closest?.(".hire-cta")) setMood("excited"); };
    const onHireOut = (event) => { if (event.target.closest?.(".hire-cta") && !event.relatedTarget?.closest?.(".hire-cta")) setMood("idle"); };
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setMood(entry.target.id === "contact" ? "happy" : "curious"); });
    }, { threshold: 0.35 });
    ["projects", "contact"].forEach((id) => { const section = document.getElementById(id); if (section) sectionObserver.observe(section); });
    window.addEventListener("portfolio-theme-change", onTheme);
    window.addEventListener("bit:mood", onMood);
    document.addEventListener("pointerover", onHireOver);
    document.addEventListener("pointerout", onHireOut);
    document.addEventListener("focusin", onHireOver);
    document.addEventListener("focusout", onHireOut);

    let idleTimer;
    const resetIdle = () => { window.clearTimeout(idleTimer); if (moodRef.current === "sleepy") setMood("idle"); idleTimer = window.setTimeout(() => setMood("sleepy"), 30000); };
    ["pointermove", "keydown", "wheel", "touchstart"].forEach((type) => window.addEventListener(type, resetIdle, { passive: true }));
    setMood("sleepy");
    const wakeTimer = window.setTimeout(() => setMood("happy", 800), 550);
    const idleStartTimer = window.setTimeout(() => setMood("idle"), 1500);
    resetIdle();
    return () => {
      alive = false;
      window.clearTimeout(timer);
      window.clearTimeout(idleTimer);
      window.clearTimeout(wakeTimer);
      window.clearTimeout(idleStartTimer);
      sectionObserver.disconnect();
      window.removeEventListener("portfolio-theme-change", onTheme);
      window.removeEventListener("bit:mood", onMood);
      document.removeEventListener("pointerover", onHireOver);
      document.removeEventListener("pointerout", onHireOut);
      document.removeEventListener("focusin", onHireOver);
      document.removeEventListener("focusout", onHireOut);
      ["pointermove", "keydown", "wheel", "touchstart"].forEach((type) => window.removeEventListener(type, resetIdle));
    };
  }, [reduced]);

  useEffect(() => {
    if (reduced) return undefined;
    let timer;
    const blinkAgain = () => {
      timer = window.setTimeout(() => {
        setBlink(true);
        window.setTimeout(() => setBlink(false), 140);
        blinkAgain();
      }, 3000 + Math.random() * 3000);
    };
    blinkAgain();
    return () => window.clearTimeout(timer);
  }, [reduced]);

  useEffect(() => {
    if (reduced || currentMood !== "laughing" || !bodyRef.current) return;
    gsap.fromTo(bodyRef.current, { y: 0, rotate: 0 }, { y: -8, rotate: -3, yoyo: true, repeat: 3, duration: gsapDuration.mascotReaction / 2, ease: gsapEase.entrance });
  }, [currentMood, reduced]);

  const handleClick = () => {
    if (!reduced) {
      setCurrentMood("laughing");
      window.setTimeout(() => setCurrentMood("idle"), 1300);
    }
  };

  return (
    <button ref={rootRef} className={`bit-mascot bit-mascot--${reduced ? "idle" : currentMood}${heroVisible ? " is-hero-visible" : ""}`} type="button" aria-label={`Bit mascot, currently ${reduced ? "idle" : currentMood}. Make Bit laugh`} aria-hidden={heroVisible} tabIndex={heroVisible ? -1 : 0} onClick={handleClick}>
      <svg viewBox="0 0 240 230" role="img" aria-hidden="true">
        <ellipse cx="120" cy="214" rx="64" ry="9" className="bit-shadow" />
        <g ref={antennaRef} className="bit-antenna"><line x1="120" y1="30" x2="120" y2="52" className="bit-antenna-stem" /><rect x="110" y="14" width="20" height="20" rx="4" className="bit-antenna-tip" /></g>
        <g ref={bodyRef} className={`bit-body${currentMood === "curious" && !reduced ? " is-curious" : ""}`}>
          <rect x="30" y="48" width="180" height="162" rx="64" className="bit-shell" />
          <path d="M30 156 Q120 199 210 156 L210 225 Q120 253 30 225Z" className="bit-shell-shade" />
          <rect x="52" y="64" width="34" height="12" rx="6" transform="rotate(-18 69 70)" className="bit-highlight" />
          <Eye side="left" mood={reduced ? "idle" : currentMood} blink={blink && !reduced} />
          <Eye side="right" mood={reduced ? "idle" : currentMood} blink={blink && !reduced} />
          {!reduced && currentMood === "sleepy" && <text x="174" y="82" className="bit-sleep-z">z</text>}
        </g>
      </svg>
    </button>
  );
}

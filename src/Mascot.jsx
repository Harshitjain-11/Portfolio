import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { gsapDuration, gsapEase } from "./motion/tokens.js";

const MOODS = [
  "idle",
  "waking",
  "happy",
  "excited",
  "drowsy",
  "sleepy",
  "curious",
  "thinking",
  "confused",
  "laughing",
  "celebrate",
];

const SECTION_GUIDE = {
  projects: { mood: "curious", tip: "Click any row for architecture notes." },
  services: { mood: "thinking", tip: "Clear scope, built in reviewable slices." },
  stack: { mood: "idle", tip: "Every tool here shipped in real work." },
  about: { mood: "happy", tip: "Based in Gwalior — building AI products." },
  credentials: { mood: "curious", tip: "Click any scan to verify certificates." },
  contact: { mood: "happy", tip: "Have an idea? Drop a quick note." },
};

function Eye({ side, mood, blink }) {
  const x = side === "left" ? 88 : 152;
  if (blink || mood === "sleepy") {
    return <path d={`M${x - 10} 124 Q${x} 129 ${x + 10} 124`} className="bit-eye-line" />;
  }
  if (mood === "drowsy" || mood === "waking") {
    return <path d={`M${x - 10} 121 L${x + 10} 123`} className="bit-eye-line" />;
  }
  if (mood === "happy" || mood === "laughing" || mood === "celebrate") {
    return <path d={`M${x - 10} 127 Q${x} 111 ${x + 10} 127`} className="bit-eye-line" />;
  }
  const radius = mood === "excited" ? 12 : mood === "curious" && side === "right" ? 13 : 10;
  const angle = mood === "confused" ? (side === "left" ? -14 : 14) : 0;
  const offsetX = mood === "thinking" ? 4 : 0;
  const offsetY = mood === "thinking" ? -4 : 0;
  return (
    <g transform={`rotate(${angle} ${x} 122) translate(${offsetX} ${offsetY})`}>
      <ellipse cx={x} cy="123" rx={radius} ry={mood === "excited" ? 15 : 19} className="bit-eye" />
      {(mood === "excited" || mood === "curious") && (
        <circle cx={x - 2} cy="116" r="3" className="bit-eye-highlight" />
      )}
    </g>
  );
}

export default function Mascot({ mood = "idle" }) {
  const bodyRef = useRef(null);
  const antennaRef = useRef(null);
  const [currentMood, setCurrentMood] = useState(MOODS.includes(mood) ? mood : "idle");
  const moodRef = useRef(currentMood);
  const [blink, setBlink] = useState(false);
  const [heroVisible, setHeroVisible] = useState(true);
  const [tip, setTip] = useState("");
  const tipMutedRef = useRef(false);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setHeroVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const body = bodyRef.current;
    const antenna = antennaRef.current;
    if (reduced || !body || !antenna) return undefined;
    const breath = gsap.to(body, {
      scaleY: 1.02,
      transformOrigin: "50% 100%",
      duration: gsapDuration.mascotBreath,
      ease: gsapEase.standard,
      yoyo: true,
      repeat: -1,
    });
    const wobble = gsap.to(antenna, {
      rotate: 5,
      transformOrigin: "50% 100%",
      duration: gsapDuration.mascotAntenna,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
    });
    return () => {
      breath.kill();
      wobble.kill();
    };
  }, [reduced]);

  useEffect(() => {
    if (reduced) return undefined;
    let alive = true;
    let moodTimer;
    let tipTimer;
    let drowsyTimer;
    let sleepTimer;

    const showTip = (text, duration = 4200) => {
      if (!text || tipMutedRef.current) return;
      window.clearTimeout(tipTimer);
      setTip(text);
      tipTimer = window.setTimeout(() => alive && setTip(""), duration);
    };

    const setMood = (next, duration = 0) => {
      if (!MOODS.includes(next)) return;
      window.clearTimeout(moodTimer);
      moodRef.current = next;
      setCurrentMood(next);
      if (duration) {
        moodTimer = window.setTimeout(() => alive && setMood("idle"), duration);
      }
    };

    const onTheme = () => {
      const dark = document.documentElement.dataset.theme === "dark";
      setMood(dark ? "drowsy" : "happy", 1500);
      showTip(dark ? "Night shift mode." : "Fresh paper palette.", 2600);
    };

    const onMood = (event) => {
      const nextMood = event.detail?.mood || "idle";
      setMood(nextMood, event.detail?.duration || 2200);
      if (event.detail?.tip) showTip(event.detail.tip, 3600);
      if (event.detail?.bounce && bodyRef.current) {
        gsap.fromTo(
          bodyRef.current,
          { y: 0 },
          {
            y: nextMood === "celebrate" ? -13 : -9,
            yoyo: true,
            repeat: nextMood === "celebrate" ? 3 : 1,
            duration: gsapDuration.mascotReaction,
            ease: gsapEase.entrance,
          }
        );
      }
    };

    const onHireOver = (event) => {
      if (event.target.closest?.(".hire-cta")) {
        setMood("excited");
        showTip("Ready when you are!", 2800);
      }
    };
    const onHireOut = (event) => {
      if (event.target.closest?.(".hire-cta") && !event.relatedTarget?.closest?.(".hire-cta")) {
        setMood("idle");
      }
    };

    let lastSection = "";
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
          setMood(guide.mood, 2200);
          showTip(guide.tip, 4200);
        }
      },
      { threshold: 0.3 }
    );

    Object.keys(SECTION_GUIDE).forEach((id) => {
      const section = document.getElementById(id);
      if (section) sectionObserver.observe(section);
    });

    const resetIdle = () => {
      window.clearTimeout(drowsyTimer);
      window.clearTimeout(sleepTimer);
      if (moodRef.current === "sleepy" || moodRef.current === "drowsy") {
        setMood("waking", 900);
      }
      drowsyTimer = window.setTimeout(() => {
        if (alive) setMood("drowsy");
      }, 24000);
      sleepTimer = window.setTimeout(() => {
        if (alive) setMood("sleepy");
      }, 30000);
    };

    document.addEventListener("portfolio-theme-change", onTheme);
    window.addEventListener("bit:mood", onMood);
    document.addEventListener("pointerover", onHireOver);
    document.addEventListener("pointerout", onHireOut);
    document.addEventListener("focusin", onHireOver);
    document.addEventListener("focusout", onHireOut);
    ["pointermove", "keydown", "wheel", "touchstart"].forEach((type) =>
      window.addEventListener(type, resetIdle, { passive: true })
    );

    // Waking -> happy -> idle sequence on first mount
    setMood("waking");
    const wakeTimer = window.setTimeout(() => alive && setMood("happy", 900), 800);
    const idleStartTimer = window.setTimeout(() => alive && setMood("idle"), 1900);
    resetIdle();

    return () => {
      alive = false;
      window.clearTimeout(moodTimer);
      window.clearTimeout(tipTimer);
      window.clearTimeout(drowsyTimer);
      window.clearTimeout(sleepTimer);
      window.clearTimeout(wakeTimer);
      window.clearTimeout(idleStartTimer);
      sectionObserver.disconnect();
      document.removeEventListener("portfolio-theme-change", onTheme);
      window.removeEventListener("bit:mood", onMood);
      document.removeEventListener("pointerover", onHireOver);
      document.removeEventListener("pointerout", onHireOut);
      document.removeEventListener("focusin", onHireOver);
      document.removeEventListener("focusout", onHireOut);
      ["pointermove", "keydown", "wheel", "touchstart"].forEach((type) =>
        window.removeEventListener(type, resetIdle)
      );
    };
  }, [reduced]);

  useEffect(() => {
    if (reduced) return undefined;
    let timer;
    let blinkTimeout;
    const blinkAgain = () => {
      timer = window.setTimeout(() => {
        setBlink(true);
        blinkTimeout = window.setTimeout(() => setBlink(false), 140);
        blinkAgain();
      }, 3000 + Math.random() * 3000);
    };
    blinkAgain();
    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(blinkTimeout);
    };
  }, [reduced]);

  useEffect(() => {
    if (reduced || !bodyRef.current) return;
    if (currentMood === "laughing") {
      gsap.fromTo(
        bodyRef.current,
        { y: 0, rotate: 0 },
        {
          y: -8,
          rotate: -3,
          yoyo: true,
          repeat: 3,
          duration: gsapDuration.mascotReaction / 2,
          ease: gsapEase.entrance,
        }
      );
    } else if (currentMood === "celebrate") {
      gsap.fromTo(
        bodyRef.current,
        { y: 0, scale: 1 },
        {
          y: -12,
          scale: 1.05,
          yoyo: true,
          repeat: 3,
          duration: gsapDuration.mascotReaction / 2,
          ease: gsapEase.entrance,
        }
      );
    }
  }, [currentMood, reduced]);

  const handleClick = () => {
    if (reduced) return;
    tipMutedRef.current = false;
    setCurrentMood("laughing");
    setTip("Hehe — let's build something cool!");
    window.setTimeout(() => {
      setCurrentMood("idle");
      setTip("");
    }, 1700);
  };

  const dismissTip = () => {
    tipMutedRef.current = true;
    setTip("");
  };

  const effectiveMood = reduced ? "idle" : currentMood;

  return (
    <div
      className={`bit-companion${heroVisible ? " is-hero-visible" : ""}`}
      aria-hidden={heroVisible}
    >
      {!reduced && tip && !heroVisible && (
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
        className={`bit-mascot bit-mascot--${effectiveMood}`}
        type="button"
        aria-label={`Bit mascot, currently ${effectiveMood}. Click to interact`}
        tabIndex={heroVisible ? -1 : 0}
        onClick={handleClick}
      >
        <svg viewBox="0 0 240 230" role="img" aria-hidden="true">
          <ellipse cx="120" cy="214" rx="64" ry="9" className="bit-shadow" />
          <g ref={antennaRef} className="bit-antenna">
            <line x1="120" y1="30" x2="120" y2="52" className="bit-antenna-stem" />
            <rect x="110" y="14" width="20" height="20" rx="4" className="bit-antenna-tip" />
          </g>
          <g
            ref={bodyRef}
            className={`bit-body${effectiveMood === "curious" ? " is-curious" : ""}`}
          >
            <rect x="30" y="48" width="180" height="162" rx="64" className="bit-shell" />
            <path d="M30 156 Q120 199 210 156 L210 225 Q120 253 30 225Z" className="bit-shell-shade" />
            <rect x="52" y="64" width="34" height="12" rx="6" transform="rotate(-18 69 70)" className="bit-highlight" />
            <Eye side="left" mood={effectiveMood} blink={blink && !reduced} />
            <Eye side="right" mood={effectiveMood} blink={blink && !reduced} />
            {effectiveMood === "sleepy" && <text x="174" y="82" className="bit-sleep-z">z</text>}
            {effectiveMood === "celebrate" && (
              <g className="bit-sparkles">
                <circle cx="44" cy="40" r="5" className="bit-sparkle-dot" />
                <circle cx="196" cy="42" r="4" className="bit-sparkle-dot" />
              </g>
            )}
          </g>
        </svg>
      </button>
    </div>
  );
}

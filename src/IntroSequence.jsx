import { useEffect, useRef } from "react";

// A deterministic field keeps the opening identical across renders.
const cells = Array.from({ length: 144 }, (_, index) => ({
  x: (index % 24) * 12 + 6,
  y: Math.floor(index / 24) * 12 + 6,
  delay: ((index * 37) % 29) * 18,
  glyph: ["·", ":", "+", "×", "·", "·"][(index * 7) % 6],
}));

export default function IntroSequence({ onComplete }) {
  const complete = useRef(onComplete);
  useEffect(() => { complete.current = onComplete; }, [onComplete]);
  useEffect(() => {
    const finish = () => complete.current?.();
    const timer = window.setTimeout(finish, 2350);
    const skip = () => { window.dispatchEvent(new Event("portfolio-intro-skip")); finish(); };
    const onKeyDown = (event) => { if (["Escape", "Tab"].includes(event.key)) skip(); };
    window.addEventListener("pointerdown", skip, { once: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <div className="intro-film" aria-label="Harshit Jain">
      <div className="intro-stage" aria-hidden="true">
        <div className="intro-topline"><span>HJ<span className="intro-dot">.</span> / STUDIO</span><span>PORTFOLIO · 01</span></div>
        <div className="intro-field">
          <svg viewBox="0 0 288 72" preserveAspectRatio="none" className="intro-cell-field">
            {cells.map(({ x, y, delay, glyph }, index) => (
              <text key={index} x={x} y={y} style={{ "--cell-delay": `${delay}ms` }}>{glyph}</text>
            ))}
          </svg>
          <div className="intro-name">
            <span className="intro-name-line"><span>Harshit</span></span>
            <span className="intro-name-line"><span>Jain<span className="intro-dot">.</span></span></span>
          </div>
          <span className="intro-scan" />
        </div>
        <div className="intro-bottomline"><span>AI / SOFTWARE ENGINEER</span><span>GWALIOR, IN</span></div>
        <div className="intro-progress"><span /></div>
      </div>
      <button className="film-skip" type="button" onClick={() => complete.current?.()}>SKIP INTRO ↗</button>
    </div>
  );
}

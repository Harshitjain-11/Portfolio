import { useEffect, useRef } from "react";
import { SkipForward } from "lucide-react";
import { startSculpture } from "./motion/introSculpture.js";
import { introMs } from "./motion/tokens.js";

const timing = { "--hold": introMs.hold + "ms", "--exit": introMs.exit + "ms" };

export default function IntroSequence({ onComplete }) {
  const canvas = useRef(null);
  const complete = useRef(onComplete);
  useEffect(() => { complete.current = onComplete; }, [onComplete]);

  function skip() {
    window.dispatchEvent(new Event("portfolio-intro-skip"));
    complete.current();
  }

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) {
      skip();
      return;
    }
    const timer = window.setTimeout(() => complete.current(), introMs.hold + introMs.exit);
    const stop = startSculpture(canvas.current, introMs.hold + introMs.exit);
    const onKey = event => {
      if (event.key === "Enter" || event.key === " ") event.preventDefault();
      if (["Escape", "Tab", " ", "Enter", "ArrowDown", "PageDown"].includes(event.key)) skip();
    };
    motion.addEventListener("change", skip);
    window.addEventListener("keydown", onKey);
    window.addEventListener("wheel", skip, { passive: true });
    window.addEventListener("touchmove", skip, { passive: true });
    return () => {
      stop?.();
      clearTimeout(timer);
      motion.removeEventListener("change", skip);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("wheel", skip);
      window.removeEventListener("touchmove", skip);
    };
  }, []);

  return (
    <div className="intro-film" style={timing} onClick={skip}>
      <div className="intro-rail">
        <span className="intro-brand">HJ<span>.</span></span>
        <button className="intro-skip" type="button">Skip intro <SkipForward size={15} /></button>
      </div>
      <div className="intro-composition">
        <div className="intro-credit" role="img" aria-label="Portfolio of Harshit Jain">
          <div className="intro-caption">Portfolio of</div>
          <div className="intro-line"><span>Harshit</span></div>
          <div className="intro-line"><span>Jain<span>.</span></span></div>
        </div>
        <div className="intro-object" aria-hidden="true">
          <svg viewBox="0 0 500 380" className="intro-drawing" fill="none" stroke="currentColor">
            <path d="M8 16h16m-8-8v16M476 16h16m-8-8v16M8 364h16m-8-8v16M476 364h16m-8-8v16" />
            <g strokeDasharray="1 7" strokeLinecap="round">
              <path d="M32 190h436M250 8v364" />
              <circle cx="250" cy="190" r="182" />
            </g>
          </svg>
          <canvas ref={canvas} />
        </div>
      </div>
      <div className="intro-rail intro-base" aria-hidden="true">
        <span>AI &amp; Full-stack engineer</span>
        <div className="intro-track"><span /></div>
        <span>Gwalior, IN</span>
      </div>
    </div>
  );
}

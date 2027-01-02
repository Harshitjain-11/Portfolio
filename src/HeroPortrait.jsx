import { useEffect, useRef } from "react";
import { assetUrl } from "./portfolioData.js";
import { introMs } from "./motion/tokens.js";

const PORTRAIT_SRC = assetUrl("/harshit-formal.webp");

export default function HeroPortrait({ introActive }) {
  const portrait = useRef(null);
  const photo = useRef(null);
  const canvas = useRef(null);
  const initialIntro = useRef(introActive);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches || navigator.connection?.saveData) return undefined;
    const image = photo.current;
    const surface = canvas.current;
    const host = portrait.current;
    let disposed = false;
    let cleanup;
    async function initialize() {
      try {
        await image.decode();
        const { mountPortraitParticles } = await import("./motion/portraitParticles.js");
        if (!disposed) cleanup = mountPortraitParticles(surface, image, host);
      } catch { /* The sharp portrait remains visible if WebGL or the image fails. */ }
    }
    // Start as the opening titles lift, so the portrait never flashes back to particles.
    let timer;
    const start = () => {
      window.clearTimeout(timer);
      window.removeEventListener("portfolio-intro-skip", start);
      initialize();
    };
    if (initialIntro.current) {
      timer = window.setTimeout(start, introMs.hold);
      window.addEventListener("portfolio-intro-skip", start);
    } else start();
    return () => {
      disposed = true;
      window.clearTimeout(timer);
      window.removeEventListener("portfolio-intro-skip", start);
      cleanup?.();
    };
  }, []);

  return (
    <div ref={portrait} className="studio-portrait">
      <img ref={photo} className="studio-photo" src={PORTRAIT_SRC} alt="Harshit Jain, AI and full-stack developer" width="1086" height="1448" decoding="async" />
      <canvas ref={canvas} className="studio-particles" aria-hidden="true" />
    </div>
  );
}

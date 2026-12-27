import { useEffect, useRef, useState } from "react";
import { assetUrl } from "./portfolioData.js";

export const PORTRAIT_SRC = assetUrl("/portrait-cutout.png");

export default function AsciiPortrait() {
  const frameRef = useRef(null);
  const imageRef = useRef(null);
  const canvasRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const frame = frameRef.current;
    const image = imageRef.current;
    const canvas = canvasRef.current;
    if (!frame || !image || !canvas || !ready) return undefined;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const touch = window.matchMedia("(pointer: coarse)").matches;
    const ctx = canvas.getContext("2d");
    let raf = 0;
    let observer;
    let visible = false;
    let start = 0;
    let particles = [];

    const resize = () => {
      const rect = frame.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, rect.width, rect.height);
      if (reduced || touch) return;
      const sample = document.createElement("canvas");
      sample.width = 72;
      sample.height = Math.round(72 * rect.height / rect.width);
      const sampleCtx = sample.getContext("2d", { willReadFrequently: true });
      sampleCtx.drawImage(image, 0, 0, sample.width, sample.height);
      const pixels = sampleCtx.getImageData(0, 0, sample.width, sample.height).data;
      particles = [];
      for (let y = 0; y < sample.height; y += 2) {
        for (let x = 0; x < sample.width; x += 2) {
          const alpha = pixels[(y * sample.width + x) * 4 + 3] / 255;
          if (alpha < 0.45) continue;
          const targetX = x / sample.width * rect.width;
          const targetY = y / sample.height * rect.height;
          particles.push({ x: Math.random() * rect.width, y: Math.random() * rect.height, tx: targetX, ty: targetY, alpha });
        }
      }
    };
    const draw = (now) => {
      if (!visible || reduced || touch) return;
      if (!start) start = now;
      const progress = Math.min(1, (now - start) / 1400);
      const rect = frame.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);
      ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--text-primary").trim();
      for (const particle of particles) {
        const eased = 1 - (1 - progress) ** 3;
        const x = particle.x + (particle.tx - particle.x) * eased;
        const y = particle.y + (particle.ty - particle.y) * eased;
        const size = 0.8 + (1 - progress) * 1.2;
        ctx.globalAlpha = particle.alpha * (1 - progress) * 0.72;
        ctx.fillRect(x, y, size, size);
      }
      ctx.globalAlpha = 1;
      frame.style.setProperty("--assembly-reveal", String(progress));
      if (progress < 1) raf = requestAnimationFrame(draw);
      else frame.style.setProperty("--assembly-reveal", "1");
    };
    observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !raf && !reduced && !touch) raf = requestAnimationFrame(draw);
      if (!visible) { cancelAnimationFrame(raf); raf = 0; }
    }, { threshold: 0 });
    resize();
    observer.observe(frame);
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(frame);
    return () => {
      observer.disconnect();
      resizeObserver.disconnect();
      cancelAnimationFrame(raf);
      frame.style.removeProperty("--assembly-reveal");
      frame.style.removeProperty("--portrait-tilt-x");
      frame.style.removeProperty("--portrait-tilt-y");
    };
  }, [ready]);

  const move = (event) => {
    if (window.matchMedia("(pointer: coarse)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = frameRef.current.getBoundingClientRect();
    frameRef.current.style.setProperty("--portrait-tilt-x", `${((event.clientY - rect.top) / rect.height - 0.5) * -3}deg`);
    frameRef.current.style.setProperty("--portrait-tilt-y", `${((event.clientX - rect.left) / rect.width - 0.5) * 3}deg`);
  };
  const resetTilt = () => {
    frameRef.current?.style.setProperty("--portrait-tilt-x", "0deg");
    frameRef.current?.style.setProperty("--portrait-tilt-y", "0deg");
  };

  return (
    <figure ref={frameRef} className="ascii-portrait hero-portrait" onPointerMove={move} onPointerLeave={resetTilt}>
      <div className="portrait-aura" aria-hidden="true" />
      <img ref={imageRef} className="ascii-portrait-photo" src={PORTRAIT_SRC} alt="Harshit Jain, AI and full-stack developer" loading="eager" decoding="async" onLoad={() => setReady(true)} onError={() => setFailed(true)} />
      <canvas ref={canvasRef} className="portrait-assembly" aria-hidden="true" />
      {failed && <div className="portrait-placeholder">Portrait unavailable — check PORTRAIT_SRC</div>}
      <figcaption className="portrait-meta"><span>HJ-01 / GWALIOR</span><span>PORTRAIT STUDY</span></figcaption>
    </figure>
  );
}

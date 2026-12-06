import { useEffect, useRef, useState } from "react";

// Replace this path when a new headshot is supplied.
export const PORTRAIT_SRC = "/portrait.jpg";

const RAMP = " .,:;irsXA253hMHGS#9B&@";

export default function AsciiPortrait() {
  const frameRef = useRef(null);
  const canvasRef = useRef(null);
  const imageRef = useRef(null);
  const pointerRef = useRef({ x: -1000, y: -1000, time: 0 });
  const [mode, setMode] = useState("ascii");
  const [photoReady, setPhotoReady] = useState(false);
  const [photoFailed, setPhotoFailed] = useState(false);

  useEffect(() => {
    const frame = frameRef.current;
    const canvas = canvasRef.current;
    const image = imageRef.current;
    if (!frame || !canvas || !image || !photoReady) return undefined;

    const ctx = canvas.getContext("2d", { alpha: false });
    const sample = document.createElement("canvas");
    const sampleCtx = sample.getContext("2d", { willReadFrequently: true });
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const touch = window.matchMedia("(pointer: coarse)").matches;
    let raf = 0;
    let visible = false;
    let startedAt = 0;
    let width = 0;
    let height = 0;
    let cell = 9;
    let cols = 0;
    let rows = 0;

    const resize = () => {
      const rect = frame.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cell = Math.max(width < 420 ? 11 : 8, Math.min(14, width / (width < 600 ? 29 : 40)));
      cols = Math.ceil(width / cell);
      rows = Math.ceil(height / cell);
      sample.width = cols;
      sample.height = rows;
      sampleCtx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--bg-primary").trim();
      sampleCtx.fillRect(0, 0, cols, rows);
      sampleCtx.drawImage(image, 0, 0, cols, rows);
    };

    const draw = (now) => {
      if (!visible) return;
      if (!startedAt) startedAt = now;
      const progress = reduceMotion ? 1 : Math.min(1, (now - startedAt) / 1500);
      const data = sampleCtx.getImageData(0, 0, cols, rows).data;
      const styles = getComputedStyle(document.documentElement);
      const ink = styles.getPropertyValue("--text-primary").trim();
      const accent = styles.getPropertyValue("--accent").trim();
      const paper = styles.getPropertyValue("--bg-primary").trim();
      const pointer = pointerRef.current;
      const ambient = touch && !reduceMotion ? (Math.sin(now / 1700) + 1) * 0.5 : 0;

      ctx.fillStyle = paper;
      ctx.fillRect(0, 0, width, height);
      ctx.font = `${cell}px "JetBrains Mono", monospace`;
      ctx.textBaseline = "top";
      for (let y = 0; y < rows; y += 1) {
        for (let x = 0; x < cols; x += 1) {
          const i = (y * cols + x) * 4;
          const brightness = (data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114) / 255;
          const near = Math.max(0, 1 - Math.hypot(x * cell - pointer.x, y * cell - pointer.y) / 115);
          const localGlow = near * near * 0.32 + ambient * 0.06;
          const threshold = Math.max(0, Math.min(RAMP.length - 1, Math.floor(brightness * (RAMP.length - 1))));
          const char = progress < 1 && Math.random() > progress ? RAMP[Math.floor(Math.random() * RAMP.length)] : RAMP[threshold];
          const stagger = Math.max(0, Math.min(1, (progress - (x / cols) * 0.14 - (y / rows) * 0.14) / 0.72));
          if (stagger <= 0 && progress < 1) {
            if (Math.random() < 0.075) {
              ctx.globalAlpha = 0.3;
              ctx.fillStyle = accent;
              ctx.fillText(RAMP[Math.floor(Math.random() * RAMP.length)], x * cell, y * cell);
            }
            continue;
          }
          ctx.globalAlpha = Math.min(1, stagger + localGlow);
          ctx.fillStyle = brightness > 0.72 || near > 0.55 ? accent : ink;
          const ripple = near * 1.6;
          const offsetX = Math.sin((x + y) * 0.7 + now / 420) * ripple;
          const offsetY = Math.cos((x - y) * 0.65 + now / 520) * ripple + ambient * 0.8;
          ctx.fillText(char, x * cell + offsetX, y * cell + offsetY);
        }
      }
      ctx.globalAlpha = 1;
      if (!reduceMotion) raf = requestAnimationFrame(draw);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(draw);
      if (!visible) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    }, { threshold: 0 });

    resize();
    observer.observe(frame);
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(frame);
    document.addEventListener("portfolio-theme-change", resize);
    return () => {
      observer.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener("portfolio-theme-change", resize);
      cancelAnimationFrame(raf);
    };
  }, [photoReady]);

  const movePointer = (event) => {
    const rect = frameRef.current.getBoundingClientRect();
    pointerRef.current = { x: event.clientX - rect.left, y: event.clientY - rect.top, time: performance.now() };
  };
  const leavePointer = () => { pointerRef.current = { x: -1000, y: -1000, time: 0 }; };

  return (
    <figure className="ascii-portrait" style={{ "--manual-photo": mode === "photo" ? 1 : 0 }} ref={frameRef} onPointerMove={movePointer} onPointerLeave={leavePointer}>
      <img className="ascii-portrait-photo" src={PORTRAIT_SRC} alt="Harshit Jain, AI and full-stack developer" loading="eager" fetchPriority="high" decoding="async" onLoad={(event) => { imageRef.current = event.currentTarget; setPhotoReady(true); }} onError={() => setPhotoFailed(true)} />
      {photoFailed && <div className="portrait-placeholder">Portrait placeholder — replace PORTRAIT_SRC</div>}
      <canvas ref={canvasRef} className="ascii-portrait-canvas" aria-hidden="true" />
      <figcaption className="portrait-meta"><span>HJ-01 / GWALIOR</span><span>ASCII FIELD</span></figcaption>
      <div className="portrait-switch" role="group" aria-label="Portrait rendering">
        <button type="button" aria-pressed={mode === "ascii"} onClick={() => setMode("ascii")}>ASCII</button>
        <button type="button" aria-pressed={mode === "photo"} onClick={() => setMode("photo")}>PHOTO</button>
      </div>
    </figure>
  );
}

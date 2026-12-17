import { useEffect, useRef, useState } from "react";

// Replace this path when a new headshot is supplied.
export const PORTRAIT_SRC = "/portrait.jpg";
const CUTOUT_SRC = "/portrait-cutout.png";
const RAMP = " .:-=+*#%@";

function getCrop(image, width, height) {
  const targetRatio = width / height;
  const imageRatio = image.naturalWidth / image.naturalHeight;
  if (imageRatio > targetRatio) {
    const cropWidth = image.naturalHeight * targetRatio;
    return [(image.naturalWidth - cropWidth) / 2, image.naturalHeight * 0.04, cropWidth, image.naturalHeight * 0.96];
  }
  const cropHeight = image.naturalWidth / targetRatio;
  return [0, Math.max(0, (image.naturalHeight - cropHeight) * 0.18), image.naturalWidth, cropHeight];
}

function preprocess(image, maskImage, width, height) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  const [sx, sy, sw, sh] = getCrop(image, width, height);
  context.drawImage(image, sx, sy, sw, sh, 0, 0, width, height);
  const pixels = context.getImageData(0, 0, width, height);
  const rgba = pixels.data;
  const gray = new Float32Array(width * height);
  let low = 255;
  let high = 0;
  for (let i = 0; i < gray.length; i += 1) {
    const offset = i * 4;
    const value = rgba[offset] * 0.2126 + rgba[offset + 1] * 0.7152 + rgba[offset + 2] * 0.0722;
    gray[i] = value;
    low = Math.min(low, value);
    high = Math.max(high, value);
  }

  // Stretch tonal range, apply a gentle gamma lift, then local unsharp contrast.
  const range = Math.max(1, high - low);
  for (let i = 0; i < gray.length; i += 1) {
    const normalized = Math.max(0, Math.min(1, (gray[i] - low) / range));
    gray[i] = Math.pow(normalized, 0.8) * 255;
  }
  const sharpened = new Float32Array(gray.length);
  const at = (x, y) => gray[Math.max(0, Math.min(height - 1, y)) * width + Math.max(0, Math.min(width - 1, x))];
  const edges = new Float32Array(gray.length);
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const i = y * width + x;
      const blur = (at(x - 1, y) + at(x + 1, y) + at(x, y - 1) + at(x, y + 1)) / 4;
      sharpened[i] = Math.max(0, Math.min(255, gray[i] + (gray[i] - blur) * 0.45));
      const gx = -at(x - 1, y - 1) + at(x + 1, y - 1) - 2 * at(x - 1, y) + 2 * at(x + 1, y) - at(x - 1, y + 1) + at(x + 1, y + 1);
      const gy = -at(x - 1, y - 1) - 2 * at(x, y - 1) - at(x + 1, y - 1) + at(x - 1, y + 1) + 2 * at(x, y + 1) + at(x + 1, y + 1);
      edges[i] = Math.min(255, Math.hypot(gx, gy) / 4);
    }
  }

  const mask = document.createElement("canvas");
  mask.width = width;
  mask.height = height;
  const maskContext = mask.getContext("2d", { willReadFrequently: true });
  if (maskImage) {
    const [mx, my, mw, mh] = getCrop(maskImage, width, height);
    maskContext.drawImage(maskImage, mx, my, mw, mh, 0, 0, width, height);
  } else {
    // The supplied portrait has a near-black backdrop; suppress its dark field.
    maskContext.fillStyle = "white";
    maskContext.fillRect(0, 0, width, height);
    for (let i = 0; i < rgba.length; i += 4) {
      const luma = gray[i / 4];
      if (luma < 23) rgba[i + 3] = 0;
    }
  }
  const alpha = maskContext.getImageData(0, 0, width, height).data;
  for (let i = 0; i < gray.length; i += 1) {
    const a = maskImage ? alpha[i * 4 + 3] / 255 : rgba[i * 4 + 3] / 255;
    // Edge energy is blended lightly so facial features remain legible at small cells.
    sharpened[i] = sharpened[i] * 0.75 + edges[i] * 0.25;
    rgba[i * 4] = sharpened[i];
    rgba[i * 4 + 1] = sharpened[i];
    rgba[i * 4 + 2] = sharpened[i];
    rgba[i * 4 + 3] = Math.round(a * 255);
  }
  context.putImageData(pixels, 0, 0);
  return context.getImageData(0, 0, width, height).data;
}

export default function AsciiPortrait() {
  const frameRef = useRef(null);
  const canvasRef = useRef(null);
  const imageRef = useRef(null);
  const pointerRef = useRef({ x: -1000, y: -1000 });
  const [mode, setMode] = useState("ascii");
  const [photoReady, setPhotoReady] = useState(false);
  const [photoFailed, setPhotoFailed] = useState(false);
  const [cutout, setCutout] = useState(null);

  useEffect(() => {
    const mask = new Image();
    mask.onload = () => setCutout(mask);
    mask.src = CUTOUT_SRC;
  }, []);

  useEffect(() => {
    const frame = frameRef.current;
    const canvas = canvasRef.current;
    const image = imageRef.current;
    if (!frame || !canvas || !image || !photoReady) return undefined;
    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const touch = window.matchMedia("(pointer: coarse)").matches;
    let raf = 0;
    let visible = false;
    let startedAt = 0;
    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let data = new Uint8ClampedArray();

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
      const targetColumns = width < 480 ? 64 : width < 900 ? 90 : 120;
      cols = Math.min(targetColumns, Math.floor(width / 3.5));
      rows = Math.round(cols * height / width);
      data = preprocess(image, cutout, cols, rows);
      if (visible && !reduceMotion && !raf) raf = requestAnimationFrame(draw);
      else if (reduceMotion) draw(performance.now());
    };

    const draw = (now) => {
      if (!visible && !reduceMotion) return;
      if (!startedAt) startedAt = now;
      const progress = reduceMotion ? 1 : Math.min(1, (now - startedAt) / 1500);
      const styles = getComputedStyle(document.documentElement);
      const ink = styles.getPropertyValue("--text-primary").trim();
      const muted = styles.getPropertyValue("--text-muted").trim();
      const accent = styles.getPropertyValue("--accent").trim();
      const isLight = document.documentElement.dataset.theme === "light";
      const pointer = pointerRef.current;
      const ambient = touch && !reduceMotion ? (Math.sin(now / 1800) + 1) * 0.5 : 0;
      const cellW = width / cols;
      const cellH = height / rows;
      const fontSize = Math.max(3, cellW * 1.12);
      ctx.fillStyle = styles.getPropertyValue("--bg-secondary").trim();
      ctx.fillRect(0, 0, width, height);
      ctx.font = `${fontSize}px "JetBrains Mono", monospace`;
      ctx.textBaseline = "middle";
      for (let y = 0; y < rows; y += 1) {
        for (let x = 0; x < cols; x += 1) {
          const index = y * cols + x;
          const offset = index * 4;
          const alpha = data[offset + 3] / 255;
          if (alpha < 0.08) continue;
          const luminance = data[offset] / 255;
          const value = isLight ? 1 - luminance : luminance;
          const glyphIndex = Math.max(0, Math.min(RAMP.length - 1, Math.round(value * (RAMP.length - 1))));
          const near = Math.max(0, 1 - Math.hypot(x * cellW - pointer.x, y * cellH - pointer.y) / 112);
          const stagger = Math.max(0, Math.min(1, (progress - x / cols * 0.12 - y / rows * 0.12) / 0.72));
          const scatter = progress < 1 && stagger < 0.98;
          const char = scatter ? RAMP[(x * 7 + y * 11 + Math.floor(now / 100)) % RAMP.length] : RAMP[glyphIndex];
          const shimmer = near * near * 0.8 + ambient * 0.07;
          ctx.globalAlpha = alpha * (scatter ? Math.max(0.12, stagger * 0.8) : 0.82) + shimmer * alpha;
          ctx.fillStyle = near > 0.12 ? accent : ((x + y) % 5 === 0 ? muted : ink);
          ctx.fillText(char, x * cellW, y * cellH + cellH / 2 + (near > 0.1 ? Math.sin(now / 250 + x) * near * 1.2 : ambient * 0.35));
        }
      }
      ctx.globalAlpha = 1;
      if (!reduceMotion) {
        if (progress >= 1 && now - startedAt < 2050) {
          const scanY = ((now - startedAt - 1500) / 550) * height;
          ctx.globalAlpha = Math.max(0, 0.28 * (1 - (now - startedAt - 1500) / 550));
          ctx.fillStyle = accent;
          ctx.fillRect(0, scanY, width, 1);
          ctx.globalAlpha = 1;
        }
        raf = requestAnimationFrame(draw);
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !raf && !reduceMotion) raf = requestAnimationFrame(draw);
      if (!visible) { cancelAnimationFrame(raf); raf = 0; }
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
  }, [photoReady, cutout]);

  const movePointer = (event) => {
    const rect = frameRef.current.getBoundingClientRect();
    pointerRef.current = { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };
  const leavePointer = () => { pointerRef.current = { x: -1000, y: -1000 }; };

  return (
    <figure className="ascii-portrait" style={{ "--manual-photo": mode === "photo" ? 1 : 0 }} ref={frameRef} onPointerMove={movePointer} onPointerLeave={leavePointer}>
      <img className="ascii-portrait-photo" src={PORTRAIT_SRC} alt="Harshit Jain, AI and full-stack developer" loading="eager" decoding="async" onLoad={(event) => { imageRef.current = event.currentTarget; setPhotoReady(true); }} onError={() => setPhotoFailed(true)} />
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

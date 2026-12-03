import React, { useEffect, useRef, useState, useCallback } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Pause,
  Play,
  ShieldCheck,
  X,
} from "lucide-react";

const clamp = (val, min, max) => Math.min(max, Math.max(min, val));

export default function CredentialCarousel({ items, getProfileUrl }) {
  const wrapperRef = useRef(null);
  const stageRef = useRef(null);
  const cardRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [lightboxItem, setLightboxItem] = useState(null);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  // Continuous target & interpolated angle position (in index units, unbounded for seamless wrapping)
  const targetStepRef = useRef(0);
  const currentFloatRef = useRef(0);
  const dragRef = useRef({ active: false, startX: 0, startStep: 0, moved: false });
  const count = items.length;

  // Reset cleanly when filter changes
  useEffect(() => {
    targetStepRef.current = 0;
    currentFloatRef.current = 0;
    setActiveIndex(0);
    setLightboxItem(null);
  }, [items]);

  // Listen to reduced-motion preference changes
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  const stepBy = useCallback(
    (delta) => {
      if (count <= 1) return;
      targetStepRef.current += delta;
      const wrapped = ((Math.round(targetStepRef.current) % count) + count) % count;
      setActiveIndex(wrapped);
    },
    [count]
  );

  const goToIndex = useCallback(
    (index) => {
      if (count <= 1) return;
      const currentRounded = Math.round(targetStepRef.current);
      const currentMod = ((currentRounded % count) + count) % count;
      let diff = index - currentMod;
      if (diff > count / 2) diff -= count;
      if (diff < -count / 2) diff += count;
      targetStepRef.current = currentRounded + diff;
      setActiveIndex(index);
    },
    [count]
  );

  // Sequential auto-rotation timer
  useEffect(() => {
    if (!isPlaying || isHovered || lightboxItem || reducedMotion || count <= 1) {
      return undefined;
    }
    const timer = window.setInterval(() => {
      stepBy(1);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [isPlaying, isHovered, lightboxItem, reducedMotion, count, stepBy]);

  // Smooth rAF 3D orbital positioning loop
  useEffect(() => {
    if (count === 0) return undefined;
    let raf = 0;
    let lastTime = performance.now();

    const layoutCards = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const stage = stageRef.current;
      if (stage) {
        const stageWidth = stage.clientWidth || 900;
        const radiusX = clamp(stageWidth * 0.36, 150, 440);
        const radiusZ = clamp(stageWidth * 0.24, 110, 290);

        if (reducedMotion) {
          currentFloatRef.current = targetStepRef.current;
        } else {
          const ease = 1 - Math.exp(-6.2 * dt);
          currentFloatRef.current += (targetStepRef.current - currentFloatRef.current) * ease;
        }

        const currentFloat = currentFloatRef.current;
        const t = now * 0.001;

        for (let i = 0; i < count; i += 1) {
          const el = cardRefs.current[i];
          if (!el) continue;

          const theta = count === 1 ? 0 : ((i - currentFloat) / count) * Math.PI * 2;
          const sinT = Math.sin(theta);
          const cosT = Math.cos(theta);
          const wrappedTheta = Math.atan2(sinT, cosT);

          const x = sinT * radiusX;
          const y = (1 - cosT) * -14 + (reducedMotion ? 0 : Math.sin(t * 1.4 + i * 0.8) * 3);
          const z = (cosT - 1) * radiusZ;
          const rotY = (-wrappedTheta * 180) / Math.PI * 0.44;
          const depthNorm = (cosT + 1) / 2; // 0 (back) -> 1 (front)
          const scale = 0.68 + depthNorm * 0.34;

          let opacity = 1;
          if (count > 4) {
            opacity = clamp((cosT + 0.32) / 0.82, 0, 1);
          } else {
            opacity = 0.48 + depthNorm * 0.52;
          }

          const zIndex = Math.round(depthNorm * 100);
          const brightness = 0.52 + depthNorm * 0.48;

          el.style.transform = `translate3d(-50%, -50%, 0) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${rotY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
          el.style.opacity = opacity.toFixed(3);
          el.style.zIndex = String(zIndex);
          el.style.filter = `brightness(${brightness.toFixed(2)})`;
          el.style.pointerEvents = opacity < 0.14 ? "none" : "auto";
        }
      }

      raf = requestAnimationFrame(layoutCards);
    };

    raf = requestAnimationFrame(layoutCards);
    return () => cancelAnimationFrame(raf);
  }, [count, reducedMotion]);

  // Keyboard navigation when lightbox is open
  useEffect(() => {
    if (!lightboxItem) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setLightboxItem(null);
      if (e.key === "ArrowRight") {
        const nextIdx = (activeIndex + 1) % count;
        goToIndex(nextIdx);
        setLightboxItem(items[nextIdx]);
      }
      if (e.key === "ArrowLeft") {
        const prevIdx = (activeIndex - 1 + count) % count;
        goToIndex(prevIdx);
        setLightboxItem(items[prevIdx]);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxItem, activeIndex, count, goToIndex, items]);

  // Pointer drag / swipe handlers on stage
  const handlePointerDown = (e) => {
    if (e.target.closest("button, a")) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startStep: targetStepRef.current,
      moved: false,
    };
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    if (Math.abs(dx) > 8) dragRef.current.moved = true;
    const sensitivity = 190;
    const nextStep = dragRef.current.startStep - dx / sensitivity;
    targetStepRef.current = nextStep;
    const wrapped = ((Math.round(nextStep) % count) + count) % count;
    setActiveIndex(wrapped);
  };

  const handlePointerUp = () => {
    if (!dragRef.current.active) return;
    targetStepRef.current = Math.round(targetStepRef.current);
    const wrapped = ((targetStepRef.current % count) + count) % count;
    setActiveIndex(wrapped);
    dragRef.current.active = false;
  };

  // Spotlight tilt on active card
  const handleCardPointerMove = (e, isFront) => {
    if (!isFront || reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const mx = ((e.clientX - rect.left) / rect.width) * 100;
    const my = ((e.clientY - rect.top) / rect.height) * 100;
    e.currentTarget.style.setProperty("--mx", `${mx}%`);
    e.currentTarget.style.setProperty("--my", `${my}%`);
  };

  const activeItem = items[activeIndex] || items[0];
  if (!activeItem) return null;

  return (
    <div
      ref={wrapperRef}
      className="cred-orbit-wrapper"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        handlePointerUp();
      }}
      onFocusCapture={() => setIsHovered(true)}
      onBlurCapture={(e) => {
        if (!wrapperRef.current?.contains(e.relatedTarget)) setIsHovered(false);
      }}
    >
      {/* 3D Orbital Stage */}
      <div
        ref={stageRef}
        className="cred-orbit-stage"
        role="region"
        aria-roledescription="carousel"
        aria-label="Certificates and credentials orbital showcase"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        {/* Subtle orbital ring guide */}
        <div className="cred-orbit-ring-glow" aria-hidden="true" />
        <div className="cred-orbit-track-arc" aria-hidden="true" />

        {items.map((item, i) => {
          const isFront = i === activeIndex;
          return (
            <article
              key={item.title}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className={`cred-orbit-card ${isFront ? "is-front" : ""}`}
              onPointerMove={(e) => handleCardPointerMove(e, isFront)}
              onClick={() => {
                if (dragRef.current.moved) return;
                if (isFront) {
                  setLightboxItem(item);
                } else {
                  goToIndex(i);
                }
              }}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  if (isFront) setLightboxItem(item);
                  else goToIndex(i);
                }
              }}
              aria-label={`${item.title} by ${item.issuer}`}
            >
              <div className="cred-card-foil" aria-hidden="true" />
              <div className="cred-card-top">
                <span className="cred-card-badge">{item.type.toUpperCase()}</span>
                <span className="cred-card-seq">
                  {String(i + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
                </span>
              </div>

              <div className="cred-card-media">
                <img src={item.image} alt={item.title} loading="lazy" draggable="false" />
                {isFront && (
                  <button
                    type="button"
                    className="cred-card-expand"
                    aria-label={`Inspect ${item.title} certificate`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightboxItem(item);
                    }}
                  >
                    <Maximize2 size={14} />
                  </button>
                )}
              </div>

              <div className="cred-card-body">
                <h3>{item.title}</h3>
                <div className="cred-card-meta">
                  <span>{item.issuer}</span>
                  <em>{item.date}</em>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Sequential Controls & Active Details Bar */}
      <div className="cred-orbit-hud">
        <div className="cred-hud-info" aria-live="polite">
          <span className="cred-hud-verified">
            <ShieldCheck size={14} />
            {activeItem.type.toUpperCase()} · {activeItem.date}
          </span>
          <strong>{activeItem.title}</strong>
          <small>{activeItem.issuer}</small>
        </div>

        <div className="cred-hud-controls">
          <button
            type="button"
            className="cred-ctrl-btn"
            onClick={() => stepBy(-1)}
            aria-label="Previous certificate"
          >
            <ChevronLeft size={18} />
          </button>

          <button
            type="button"
            className="cred-ctrl-btn cred-ctrl-play"
            onClick={() => setIsPlaying((p) => !p)}
            aria-label={isPlaying ? "Pause sequential rotation" : "Play sequential rotation"}
            title={isPlaying ? "Pause rotation" : "Resume rotation"}
          >
            {isPlaying ? <Pause size={15} /> : <Play size={15} />}
          </button>

          <button
            type="button"
            className="cred-ctrl-btn"
            onClick={() => stepBy(1)}
            aria-label="Next certificate"
          >
            <ChevronRight size={18} />
          </button>

          <a
            href={activeItem.verifyUrl || getProfileUrl(activeItem)}
            target="_blank"
            rel="noreferrer"
            className="cred-hud-verify"
          >
            Verify Record <ArrowUpRight size={14} />
          </a>
        </div>
      </div>

      {/* Sequential Dots */}
      <div className="cred-orbit-dots" role="group" aria-label="Select certificate">
        {items.map((item, i) => (
          <button
            key={item.title}
            type="button"
            aria-pressed={i === activeIndex}
            aria-label={`Show ${item.title}`}
            className={`cred-orbit-dot ${i === activeIndex ? "is-active" : ""}`}
            onClick={() => goToIndex(i)}
          />
        ))}
      </div>

      {/* Lightbox Modal for full certificate inspection */}
      {lightboxItem && (
        <div
          className="cred-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
        >
          <div className="cred-lightbox-panel" onClick={(e) => e.stopPropagation()}>
            <div className="cred-lightbox-header">
              <div>
                <span>{lightboxItem.type.toUpperCase()}</span>
                <h3>{lightboxItem.title}</h3>
                <small>
                  {lightboxItem.issuer} · {lightboxItem.date}
                </small>
              </div>
              <button
                type="button"
                className="cred-lightbox-close"
                onClick={() => setLightboxItem(null)}
                aria-label="Close certificate preview"
              >
                <X size={20} />
              </button>
            </div>

            <div className="cred-lightbox-stage">
              <img src={lightboxItem.image} alt={lightboxItem.title} />
            </div>

            <div className="cred-lightbox-footer">
              <div className="cred-lightbox-nav">
                <button
                  type="button"
                  onClick={() => {
                    const prevIdx = (activeIndex - 1 + count) % count;
                    goToIndex(prevIdx);
                    setLightboxItem(items[prevIdx]);
                  }}
                >
                  <ChevronLeft size={16} /> Prev
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const nextIdx = (activeIndex + 1) % count;
                    goToIndex(nextIdx);
                    setLightboxItem(items[nextIdx]);
                  }}
                >
                  Next <ChevronRight size={16} />
                </button>
              </div>
              <a
                href={lightboxItem.verifyUrl || getProfileUrl(lightboxItem)}
                target="_blank"
                rel="noreferrer"
                className="cred-hud-verify"
              >
                View Profile Record <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

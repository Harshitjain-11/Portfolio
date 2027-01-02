import { useRef } from "react";
import { useBit } from "./motion/useBit.js";

// Keep the guide visible and responsive during WebGL context loss and on
// devices with hardware acceleration disabled.
function GuideSilhouette() {
  return <svg className="bit-fallback" viewBox="0 0 96 104">
    <defs>
      <linearGradient id="guide-alloy" x2=".25" y2="1">
        <stop stopColor="#faf8ef" />
        <stop offset=".42" stopColor="#c6c7c7" />
        <stop offset=".84" stopColor="#63676c" />
        <stop offset="1" stopColor="#b0b4b6" />
      </linearGradient>
      <linearGradient id="guide-optic" x2=".35" y2="1">
        <stop stopColor="#596068" />
        <stop offset=".48" stopColor="#11151b" />
        <stop offset="1" stopColor="#050609" />
      </linearGradient>
    </defs>
    <g stroke="#22262a" strokeWidth="1.5" fill="url(#guide-alloy)">
      <rect x="37" y="50" width="22" height="33" rx="7" fill="#1c1e21" />
      <rect x="30" y="58" width="36" height="24" rx="10" />
      <rect x="16" y="57" width="12" height="24" rx="6" transform="rotate(14 22 69)" />
      <rect className="bit-fallback-arm" x="68" y="57" width="12" height="24" rx="6" />
      <g className="bit-fallback-feet">
        <rect x="33" y="82" width="11" height="8" rx="3" />
        <rect x="52" y="82" width="11" height="8" rx="3" />
      </g>
      <rect x="41" y="65" width="14" height="8" rx="4" fill="#101215" />
      <path stroke="var(--bit-signal)" strokeWidth="3" d="M44 69h8" />
    </g>
    <g className="bit-lens">
      <rect x="12" y="23" width="72" height="22" rx="10" fill="var(--bit-signal)" />
      <rect x="18" y="12" width="60" height="44" rx="17" fill="url(#guide-alloy)" stroke="#32363a" />
      <rect x="21" y="18" width="54" height="34" rx="14" fill="url(#guide-optic)" stroke="#101113" strokeWidth="2" />
      <path stroke="#fffdf6" strokeWidth="5.5" strokeLinecap="round" d="M38 31v8m20-8v8" />
    </g>
  </svg>;
}

export default function BitRobot({ section, open, moved, replyCount }) {
  const stage = useRef(null);
  const canvas = useRef(null);
  useBit(stage, canvas, section, open, moved, replyCount);
  return (
    <span ref={stage} className="bit-model" aria-hidden="true">
      <span className="bit-aperture" />
      <span className="bit-lift">
        <canvas ref={canvas} />
        <GuideSilhouette />
      </span>
    </span>
  );
}

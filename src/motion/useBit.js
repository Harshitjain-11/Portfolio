import { useEffect, useRef } from "react";
import { gsapDuration } from "./tokens.js";
import { createBitRenderer } from "./bitRenderer.js";
import { drawBit, poses } from "./bitModel.js";

const clamp = x => Math.max(0, Math.min(1, x));
const smooth = x => clamp(x) ** 2 * (3 - 2 * clamp(x));
const darkMode = () => document.documentElement.dataset.theme === "dark";

// Motion lives outside the React render loop. A settled guide uses no frames.
function mountGuide(stage, canvas) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const abort = new AbortController();
  const options = { passive: true, signal: abort.signal };
  let renderer = createBitRenderer(canvas);
  let frame = 0, previous = 0, previousY = window.scrollY;
  let section = "top", open = false, locked = !!document.querySelector("dialog[open]");
  let aim = null, scrollTarget = null, engaged = false;
  let start = null, waveAt = null, runAt = null;
  let replyAt = -Infinity;
  const trigger = stage.parentElement;
  const state = { yaw: 0, pitch: 0, dark: darkMode(), deploy: 0, optics: 0, turn: 0, lift: 0 };

  function wake() {
    if (!frame && !document.hidden && !locked) frame = requestAnimationFrame(update);
  }
  function resize() {
    const width = Math.min(240, Math.round(stage.clientWidth * Math.min(3, Math.max(2, devicePixelRatio))));
    if (width && width !== canvas.width) {
      canvas.width = width;
      canvas.height = Math.round(width * 104 / 96);
    }
    wake();
  }
  function update(time) {
    frame = 0;
    if (locked || document.hidden) return;
    if (start === null) start = time;
    const still = reduced.matches;
    const elapsed = still ? 1 : clamp((time - start) / (gsapDuration.guideEntry * 1000));
    if (still) start = -Infinity;
    const aperture = smooth(elapsed / .24);
    const arrival = smooth((elapsed - .16) / .72);
    if (still) waveAt = runAt = replyAt = -Infinity;
    if (waveAt === null) waveAt = start + gsapDuration.guideEntry * 1000 * .78;
    const greeting = clamp((time - waveAt) / (gsapDuration.guideWave * 1000));
    const travel = runAt === null ? 1 : clamp((time - runAt) / (gsapDuration.guideRun * 1000));
    const reply = clamp((time - replyAt) / (gsapDuration.guideReply * 1000));
    state.pulse = smooth(reply / .2) * smooth((1 - reply) / .22);
    state.phase = reply * Math.PI * 6;
    state.wave = smooth(greeting / .22) * smooth((1 - greeting) / .22);
    state.wrist = Math.sin(greeting * Math.PI * 6) * .43;
    state.run = smooth(travel / .15) * smooth((1 - travel) / .15);
    state.stride = Math.sin(travel * Math.PI * 10) * state.run;
    const distance = Math.sin(Math.PI * travel) ** 2;
    if (travel < 1 || runAt !== null) {
      trigger.style.setProperty("--travel", travel < 1 ? distance : 0);
      if (travel === 1) runAt = null;
    }
    const step = still ? 1 : 1 - Math.exp(-Math.min(48, time - previous) / 105);
    previous = time;
    const rect = stage.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height * .34;
    const targetPoint = scrollTarget ?? aim;
    const dx = (targetPoint?.x ?? window.innerWidth * .35) - x;
    const dy = (targetPoint?.y ?? window.innerHeight * .52) - y;
    const pose = poses[section] ?? poses.top;
    const target = {
      yaw: still ? -.17 : .65 * dx / Math.hypot(dx, innerWidth * .36) * (1 - state.wave * .8),
      pitch: still ? .045 : .39 * dy / Math.hypot(dy, innerHeight * .46) * (1 - state.wave * .8),
      deploy: still ? 0 : open ? .33 : clamp(pose.deploy + (engaged ? .18 : 0)) * arrival,
      optics: (open || still) ? 0 : pose.optics,
    };
    let moving = elapsed < 1 || greeting < 1 || travel < 1 || reply < 1;
    for (const key of Object.keys(target)) {
      const remaining = target[key] - state[key];
      if (Math.abs(remaining) < .002 || still) state[key] = target[key];
      else {
        state[key] += remaining * step;
        moving = true;
      }
    }
    state.turn = (1 - arrival) * 1.45;
    state.lift = (1 - arrival) * -6 + Math.sin(smooth((elapsed - .44) / .56) * Math.PI) * 3;
    state.lift += state.run * 2 + Math.abs(state.stride) * 2.5;
    stage.style.setProperty("--running", state.run);
    if (elapsed < 1 || stage.style.getPropertyValue("--arrival") !== "1") {
      const opening = aperture * (1.22 - .22 * arrival);
      stage.style.setProperty("--aperture", opening);
      stage.style.setProperty("--arrival", arrival);
    }
    if (renderer) {
      drawBit(renderer, state);
      if (!stage.hasAttribute("data-ready")) stage.dataset.ready = "";
    } else {
      delete stage.dataset.ready;
      stage.style.setProperty("--look-x", state.yaw * 10 + "px");
      stage.style.setProperty("--look-y", state.pitch * 10 + state.pulse * 3 + "px");
      stage.style.setProperty("--wave", state.wave * (142 + state.wrist * 60) + "deg");
      stage.style.setProperty("--stride", state.stride * 5 + "px");
    }
    if (moving) wake();
  }

  function point(x, y, target) {
    if (reduced.matches) return;
    scrollTarget = null;
    engaged = !!target.closest?.("a, button, input, textarea");
    aim = { x, y };
    wake();
  }
  function focus({ target }) {
    if (!target.getBoundingClientRect) return;
    const box = target.getBoundingClientRect();
    point(box.left + box.width / 2, box.top + box.height / 2, target);
  }
  function lookAtPage() {
    aim = null;
    scrollTarget = null;
    engaged = false;
    wake();
  }
  function scroll() {
    if (reduced.matches) return;
    const direction = Math.sign(window.scrollY - previousY);
    previousY = window.scrollY;
    if (!direction) return;
    // Lead the content coming into view, keeping the reader's horizontal
    // position. A fresh pointer or keyboard event takes over immediately.
    scrollTarget = {
      x: aim?.x ?? window.innerWidth * .35,
      y: window.innerHeight * (direction > 0 ? .8 : .18),
    };
    engaged = false;
    wake();
  }

  const observer = new ResizeObserver(resize);
  observer.observe(stage);
  resize();
  trigger.addEventListener("pointerenter", event => {
    if (event.pointerType !== "mouse" || reduced.matches || open || runAt !== null) return;
    const now = performance.now();
    if (now - waveAt > 3500) { waveAt = now; wake(); }
  }, options);
  for (const type of ["pointermove", "pointerdown"]) {
    window.addEventListener(type, event => point(event.clientX, event.clientY, event.target), options);
  }
  document.addEventListener("pointerleave", lookAtPage, options);
  document.addEventListener("focusin", focus, options);
  window.addEventListener("scroll", scroll, options);
  reduced.addEventListener("change", lookAtPage, options);
  document.addEventListener("portfolio-theme-change", () => { state.dark = darkMode(); wake(); }, options);
  document.addEventListener("visibilitychange", wake, options);
  window.addEventListener("portfolio-scroll-lock", () => { locked = true; }, options);
  window.addEventListener("portfolio-scroll-unlock", () => { locked = false; lookAtPage(); }, options);
  canvas.addEventListener("webglcontextlost", event => {
    event.preventDefault();
    renderer = null;
    wake();
  }, { signal: abort.signal });
  canvas.addEventListener("webglcontextrestored", () => {
    renderer = createBitRenderer(canvas);
    wake();
  }, options);

  return {
    acknowledge() {
      if (!open || reduced.matches) return;
      replyAt = performance.now();
      wake();
    },
    sync(active, expanded, moved) {
      const now = performance.now();
      if (!expanded) replyAt = -Infinity;
      if (expanded || moved) {
        if (runAt !== null) runAt = -Infinity;
        if (expanded && !open) waveAt = now;
      } else if (!reduced.matches && active !== section && start !== null && !locked) {
        if (active === "contact" || active === "top") {
          waveAt = now;
          if (runAt !== null) runAt = -Infinity;
        } else if (!trigger.matches(":hover, :focus-visible")) {
          waveAt = -Infinity;
          runAt ??= now;
        }
      }
      section = active;
      open = expanded;
      wake();
    },
    dispose() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      abort.abort();
      renderer?.dispose();
    },
  };
}

export function useBit(stage, canvas, section, open, moved, replyCount) {
  const guide = useRef(null);
  useEffect(() => {
    guide.current = mountGuide(stage.current, canvas.current);
    return () => guide.current.dispose();
  }, [stage, canvas]);
  useEffect(() => guide.current.sync(section, open, moved), [section, open, moved]);
  useEffect(() => {
    if (replyCount) guide.current.acknowledge();
  }, [replyCount]);
}

import { useLayoutEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gsapDuration as duration, gsapEase as ease } from "./tokens.js";

gsap.registerPlugin(ScrollTrigger);

// Finish the entrance while the content is in the lower third of the window.
// The trigger is always a stationary parent, never a moving button or headline.
function enter(trigger, end = "top 72%") {
  return { trigger, start: "top 99%", end: "clamp(" + end + ")", scrub: duration.scrollCatchUp };
}

function sectionTitles(select) {
  for (const track of select(".section-trace")) {
    const label = track.parentElement;
    const head = track.firstElementChild;
    gsap.timeline({ scrollTrigger: { ...enter(label, "top 57%"), invalidateOnRefresh: true } })
      .fromTo(head, { opacity: 0 }, { opacity: 1, duration: .12 }, 0)
      .fromTo(head, { x: 0 }, {
        x: () => Math.max(0, track.clientWidth - head.offsetWidth),
        duration: .64, ease: "power1.inOut",
      }, 0)
      .to(head, { opacity: 0, duration: .12 }, .58)
      .fromTo(label.querySelectorAll(".section-mark path"), { strokeDashoffset: 1 },
        { strokeDashoffset: 0, duration: .48, stagger: .06, ease: ease.standard }, .43);
  }
  for (const heading of select(".scroll-heading")) {
    // Let the words finish even if the visitor stops with a title at the fold.
    gsap.fromTo(heading.querySelectorAll(".word-face"),
      { yPercent: 115, rotation: 5 },
      { yPercent: 0, rotation: 0, ease: ease.standard, duration: duration.sectionHeading,
        stagger: duration.wordStagger, scrollTrigger: {
          trigger: heading, start: "top bottom", end: "bottom top", toggleActions: "play complete restart reset",
        } });
  }
}

function readingMotion(select) {
  for (const paragraph of select("section:not(.hero) p[data-reveal], .contact-heading-block > p:last-child")) {
    gsap.fromTo(paragraph, { y: 24 }, { y: 0, ease: ease.standard, scrollTrigger: enter(paragraph) });
  }
  for (const row of select(".studio-project-row, .service-row")) {
    const project = row.classList.contains("studio-project-row");
    const main = row.querySelector(project ? ".project-row-main" : "div");
    const tl = gsap.timeline({ scrollTrigger: enter(row, "top 68%") });
    tl.fromTo(row, { "--rule": 0 }, { "--rule": 1, duration: .85, ease: "power1.inOut" }, 0)
      .fromTo(row.firstElementChild, { y: 18 }, { y: 0, duration: .52, ease: ease.standard }, 0)
      .fromTo(main.children, { x: project ? 32 : 10, y: 12 }, {
        x: 0, y: 0, ease: ease.entrance, duration: .73, stagger: .1,
      }, 0);
    if (project) tl.fromTo(row.querySelector(".project-row-arrow svg"),
      { rotation: 90, scale: .6 }, { rotation: 0, scale: 1, duration: .62, ease: ease.standard }, .16);
  }
  for (const row of select(".stack-row, .contact-aside a")) {
    gsap.fromTo(row.children, { y: 22 }, {
      y: 0, stagger: .08, ease: ease.standard, scrollTrigger: enter(row),
    });
  }
  const copy = select(".about-copy")[0];
  gsap.timeline({ scrollTrigger: { trigger: copy, start: "top 75%", end: "bottom 36%", scrub: duration.rowCatchUp } })
    .fromTo(copy, { "--marker": "0%" }, { "--marker": "100%", duration: 1, ease: "none" }, 0)
    .fromTo(copy, { "--marker-opacity": 0 }, { "--marker-opacity": 1, duration: .12 }, 0)
    .to(copy, { "--marker-opacity": 0, duration: .12 }, .88);
  for (const paragraph of copy.children) {
    gsap.timeline({ scrollTrigger: { trigger: paragraph, start: "top 87%", end: "bottom 33%", scrub: duration.rowCatchUp } })
      .fromTo(paragraph, { "--read": "0%" }, { "--read": "100%", ease: ease.standard })
      .to(paragraph, { "--read": "0%", ease: "power1.in" });
  }
  const list = select(".credential-list")[0];
  // The rows change with the badge/training tabs. Leave their fixed previews untransformed.
  gsap.fromTo(list, { "--unfold": 0 }, { "--unfold": 1, ease: "none", scrollTrigger: enter(list, "bottom 85%") });
}

function processMotion(select, horizontal) {
  const viewport = select(".process-pin")[0];
  const strip = viewport.querySelector(".process-strip");
  const steps = [...strip.children];
  const distance = () => Math.max(0, strip.scrollWidth - strip.clientWidth);
  let slide;
  if (horizontal) {
    const timeline = gsap.timeline({ scrollTrigger: {
      trigger: viewport, start: "center 55%", end: () => "+=" + distance(),
      pin: true, scrub: duration.processScrub, invalidateOnRefresh: true, refreshPriority: 1,
    } });
    timeline.to(strip, { x: () => -distance(), ease: "none", duration: duration.processPin }, 0)
      .fromTo(viewport.querySelector(".process-progress"), { scaleX: .25 },
        { scaleX: 1, ease: "none", duration: duration.processPin }, 0);
    slide = timeline;
  }

  steps.forEach((step, index) => {
    // The first pair draws on vertical entry. The next pair shares the strip's
    // timeline so a change of viewport width never cuts the last drawing short.
    const sliding = horizontal && index >= 2;
    const draw = gsap.timeline(sliding ? {} : {
      scrollTrigger: enter(step.querySelector("svg"), "center 62%"),
    });
    draw
      .fromTo(step.querySelector(".process-drawing"), { strokeDashoffset: 1 },
        { strokeDashoffset: 0, duration: duration.sectionReveal, ease: "power1.inOut" })
      .fromTo(step.querySelector(".process-signal"), { scale: 0 }, { scale: 1, duration: .3, ease: "back.out(2)" }, "-=.2");
    if (sliding) slide.add(draw.duration(duration.processPin * .44), (index - 2) * duration.processPin * .5);
  });
}

function magnet(button) {
  const x = gsap.quickTo(button, "x", { duration: duration.magneticReturn, ease: ease.editorial });
  const y = gsap.quickTo(button, "y", { duration: duration.magneticReturn, ease: ease.editorial });
  function move(event) {
    const rect = button.getBoundingClientRect();
    x((event.clientX - rect.left - rect.width / 2) * .12);
    y((event.clientY - rect.top - rect.height / 2) * .16);
  }
  function reset() { x(0); y(0); }
  button.addEventListener("pointermove", move);
  button.addEventListener("pointerleave", reset);
  return () => {
    button.removeEventListener("pointermove", move);
    button.removeEventListener("pointerleave", reset);
  };
}

function smoothWheel() {
  const lenis = new Lenis({ autoRaf: false, smoothWheel: true, anchors: { immediate: true } });
  const stop = () => lenis.stop();
  const start = () => lenis.start();
  if (document.querySelector("dialog[open]")) stop();
  const tick = () => lenis.raf(performance.now());
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(tick);
  window.addEventListener("portfolio-scroll-lock", stop);
  window.addEventListener("portfolio-scroll-unlock", start);
  return () => {
    gsap.ticker.remove(tick);
    window.removeEventListener("portfolio-scroll-lock", stop);
    window.removeEventListener("portfolio-scroll-unlock", start);
    lenis.destroy();
  };
}

export function usePortfolioMotion(rootRef) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    const select = gsap.utils.selector(root);
    const media = gsap.matchMedia(root);
    const motion = "(prefers-reduced-motion: no-preference)";
    media.add(motion, () => {
      const stopWheel = smoothWheel();
      gsap.fromTo(select(".hero [data-reveal]"), { opacity: .75, y: 8 }, {
        opacity: 1, y: 0, duration: duration.heroReveal, stagger: .035,
        ease: ease.editorial, clearProps: "transform,opacity",
      });
      // Keep the portrait anchored while the three type lines separate on exit.
      gsap.to(select(".hero h1 > span"), {
        xPercent: index => -2 - index * 1.4, y: index => -36 + index * 12, ease: "none",
        scrollTrigger: { trigger: select(".hero")[0], start: "top top", end: "top -50%", scrub: true },
      });
      sectionTitles(select);
      readingMotion(select);
      let refreshFrame;
      function refresh() {
        cancelAnimationFrame(refreshFrame);
        refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());
      }
      const observer = new ResizeObserver(refresh);
      observer.observe(select(".credential-list")[0]);
      observer.observe(select(".hero")[0]);
      return () => {
        cancelAnimationFrame(refreshFrame);
        observer.disconnect();
        stopWheel();
      };
    });
    media.add({ motion, wide: "(min-width: 769px) and (min-height: 600px)" }, ({ conditions }) => {
      if (conditions.motion) processMotion(select, conditions.wide);
    });
    media.add(motion + " and (hover: hover) and (pointer: fine)", () => magnet(select(".hire-cta")[0]));
    return () => media.revert();
  }, [rootRef]);
}

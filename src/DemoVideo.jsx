import { useEffect, useRef, useState } from "react";
import { assetUrl } from "./portfolioData.js";

let activeVideo = null;

export default function DemoVideo({ project, preview = false, className = "" }) {
  const rootRef = useRef(null);
  const videoRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const saveData = Boolean(navigator.connection?.saveData);
  const enabled = Boolean(project.demo?.mp4) && !reduced && !saveData;

  useEffect(() => {
    const node = rootRef.current;
    if (!node || !enabled) return undefined;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.intersectionRatio >= 0.5), { threshold: [0, 0.5] });
    observer.observe(node);
    return () => observer.disconnect();
  }, [enabled]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !enabled || !visible) { video?.pause(); return undefined; }
    const previous = activeVideo;
    previous?.pause();
    activeVideo = video;
    video.play().catch(() => {});
    const onOther = () => { if (activeVideo !== video) video.pause(); };
    window.addEventListener("portfolio-video-play", onOther);
    window.dispatchEvent(new Event("portfolio-video-play"));
    return () => { window.removeEventListener("portfolio-video-play", onOther); video.pause(); if (activeVideo === video) activeVideo = null; };
  }, [enabled, visible]);

  return <span ref={rootRef} data-cursor-label={preview ? "Play" : undefined} className={`demo-video ${preview ? "demo-video-preview" : ""} ${className}`}>
    <video ref={videoRef} muted loop playsInline preload="metadata" poster={project.demo?.poster} width="1280" height="720" aria-label={`${project.name} product demo`}>
      {project.demo?.webm && <source src={project.demo.webm} type="video/webm" />}
      {project.demo?.mp4 && <source src={project.demo.mp4} type="video/mp4" />}
    </video>
    <img className="demo-video-poster" src={project.demo?.poster || assetUrl(`/demos/poster-${project.id}.svg`)} alt="" loading="lazy" width="1280" height="720" />
  </span>;
}

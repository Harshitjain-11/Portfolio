import { useEffect, useRef, useState } from "react";

function allowMotion() {
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches && !navigator.connection?.saveData;
}

export default function DemoVideo({ project, preview = false, className = "" }) {
  const videoRef = useRef(null);
  const [motion, setMotion] = useState(allowMotion);
  const { mp4, webm, previewStart } = project.demo;
  const poster = preview && previewStart ? project.images[0].src : project.demo.poster;
  // Jump directly into the recorded interaction on hover. The full player starts at zero.
  function startPreview(event) {
    const player = event.currentTarget;
    if (preview && previewStart && player.duration > previewStart) player.currentTime = previewStart;
  }
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setMotion(allowMotion());
    preference.addEventListener("change", sync);
    navigator.connection?.addEventListener("change", sync);
    return () => {
      preference.removeEventListener("change", sync);
      navigator.connection?.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!motion || !video) return;
    let visible = preview;
    let alive = true;
    const sync = () => {
      if (!alive || !visible || document.hidden) video.pause();
      else video.play().catch(() => { /* Keep the poster when playback is blocked. */ });
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .5;
      sync();
    }, { threshold: [0, .5] });
    observer.observe(video);
    document.addEventListener("visibilitychange", sync);
    if (preview) sync();
    return () => {
      alive = false;
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      video.pause();
    };
  }, [motion, preview]);

  return <span className={`demo-video ${className}`}>
    {motion ? <video ref={videoRef} muted loop playsInline preload="none" controls={!preview} onLoadedMetadata={startPreview}
      poster={poster} width="1280" height="720" aria-label={`${project.name} product demo`}>
      {webm && <source src={webm} type="video/webm" />}
      <source src={mp4} type="video/mp4" />
    </video> : <img className="demo-video-poster" src={poster} alt={project.name + " demonstration"} width="1280" height="720" />}
  </span>;
}

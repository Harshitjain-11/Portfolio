import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import DemoVideo from "./DemoVideo.jsx";

export default function ProjectCaseStudy({ project, onClose }) {
  const titleRef = useRef(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    const priorFocus = document.activeElement;
    const priorOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.dispatchEvent(new Event("portfolio-scroll-lock"));
    titleRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab") return;
      const focusable = dialogRef.current?.querySelectorAll("a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])");
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && (document.activeElement === first || document.activeElement === titleRef.current)) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = priorOverflow;
      window.dispatchEvent(new Event("portfolio-scroll-unlock"));
      window.removeEventListener("keydown", onKeyDown);
      priorFocus?.focus?.();
    };
  }, [onClose]);

  return (
    <div className="case-study-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <article ref={dialogRef} className="case-study-page" role="dialog" aria-modal="true" aria-labelledby="case-study-title" data-flip-id={`project-${project.id}`}>
        <button className="case-study-back" type="button" onClick={onClose}><ArrowLeft size={16} /> All projects</button>
        <p className="section-label"><span className="section-label-dot" />CASE STUDY / {project.number}</p>
        <h2 id="case-study-title" ref={titleRef} tabIndex="-1" className="case-study-title">{project.name}</h2>
        <p className="case-study-subtitle">{project.subtitle}</p>
        <DemoVideo project={project} className="case-study-demo" />
        <div className="case-study-rule" />
        <div className="case-study-content">
          <div className="case-study-demo-sticky"><DemoVideo project={project} className="case-study-demo-body" /></div>
          <div className="case-study-copy">
            <section><h3>Problem</h3><p>{project.problem}</p></section>
            <section><h3>What I built</h3><p>{project.built}</p></section>
            <section><h3>Stack</h3><p>{project.stack.join(" · ")}</p></section>
            <section><h3>Outcome</h3><p>{project.outcome}</p></section>
          </div>
        </div>
        <div className="case-study-links">
          <span>Live: {project.live && project.live !== "TODO" ? <a href={project.live} target="_blank" rel="noreferrer">Open project <ArrowUpRight size={14} /></a> : "Source repository only"}</span>
          <span>Code: {project.repo && project.repo !== "TODO" ? <a href={project.repo} target="_blank" rel="noreferrer">View repository <ArrowUpRight size={14} /></a> : "Unavailable"}</span>
        </div>
        <button className="case-study-close" type="button" onClick={onClose}>Close case study</button>
      </article>
    </div>
  );
}

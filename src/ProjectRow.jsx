import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight } from "lucide-react";
import DemoVideo from "./DemoVideo.jsx";
import SystemDiagram from "./SystemDiagram.jsx";

const desktop = "(hover: hover) and (pointer: fine) and (min-width: 560px)";

function ProjectPreview({ project, panel }) {
  const image = project.images?.[0];
  return createPortal(
    <div ref={panel} className="floating-project-preview" aria-hidden="true">
      <div className="preview-media">
        {project.demo ? <DemoVideo project={project} preview /> :
          image ? <img src={image.src} alt="" /> : <SystemDiagram project={project} />}
        <span className="preview-caption">{project.name}<span>View case study ↗</span></span>
      </div>
    </div>, document.body
  );
}

export default function ProjectList({ projects, onOpen, disabled }) {
  const [active, setActive] = useState(null);
  const panel = useRef(null);
  const point = useRef({ x: 0, y: 0 });
  const mode = useRef(null);

  function hide() {
    mode.current = null;
    setActive(null);
  }

  // Stay in the right-hand lane so the title under the cursor stays readable.
  function place() {
    const node = panel.current;
    if (!node) return;
    const { x, y, row } = point.current;
    const left = Math.min(window.innerWidth - node.offsetWidth - 24,
      Math.max(window.innerWidth * .53, x + 42));
    // On narrow windows with a mouse, keep the active row clear of the preview.
    const narrow = window.innerWidth <= 850;
    const anchor = narrow && row
      ? (row.bottom + node.offsetHeight + 20 < window.innerHeight ? row.bottom + 6 : row.top - node.offsetHeight - 6)
      : y - node.offsetHeight / 2;
    const top = Math.max(92, Math.min(window.innerHeight - node.offsetHeight - 16, anchor));
    node.style.transform = `translate3d(${left}px,${top}px,0)`;
  }

  useLayoutEffect(() => {
    if (!disabled && active) place();
  }, [active, disabled]);

  useEffect(() => {
    const onScroll = () => {
      if (mode.current !== "pointer") return;
      const { x, y } = point.current;
      if (!document.elementFromPoint(x, y)?.closest("[data-preview]")) hide();
    };
    const onEscape = event => { if (event.key === "Escape") hide(); };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", hide);
    window.addEventListener("blur", hide);
    window.addEventListener("portfolio-scroll-lock", hide);
    window.addEventListener("keydown", onEscape);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", hide);
      window.removeEventListener("blur", hide);
      window.removeEventListener("portfolio-scroll-lock", hide);
      window.removeEventListener("keydown", onEscape);
    };
  }, []);

  function show(event, project, via) {
    if (disabled || !window.matchMedia(desktop).matches || event.pointerType === "touch") return;
    if (via === "keyboard" && !event.currentTarget.matches(":focus-visible")) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    mode.current = via;
    point.current = via === "keyboard"
      ? { x: bounds.right * .6, y: bounds.top + bounds.height / 2, row: bounds }
      : { x: event.clientX, y: event.clientY, row: bounds };
    if (active !== project) setActive(project);
    else place();
  }

  return <div className="project-list" onPointerLeave={() => { if (mode.current === "pointer") hide(); }}>
    {projects.map(project => <button key={project.id} className="project-row studio-project-row" type="button"
      data-project-id={project.id} aria-haspopup="dialog" data-preview={active === project || undefined}
      onClick={event => { event.currentTarget.focus({ preventScroll: true }); hide(); onOpen(project); }}
      onPointerMove={event => show(event, project, "pointer")}
      onFocus={event => show(event, project, "keyboard")}
      onBlur={() => { if (mode.current === "keyboard") hide(); }}>
      <span className="project-row-number">{project.number}</span>
      <span className="project-row-main"><strong>{project.name}</strong><small>{project.subtitle}</small></span>
      <span className="project-row-type">{project.category}</span>
      <span className="project-row-arrow"><ArrowUpRight size={20} aria-hidden="true" /></span>
    </button>)}
    {active && !disabled && <ProjectPreview key={active.id} panel={panel} project={active} />}
  </div>;
}

import Overlay from "./Overlay.jsx";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import DemoVideo from "./DemoVideo.jsx";
import SystemDiagram from "./SystemDiagram.jsx";

export default function ProjectCaseStudy({ project, onClose }) {
  const heroImage = !project.demo && project.images?.[0];
  const gallery = heroImage ? project.images.slice(1) : project.images;
  return (
    <Overlay className="case-study-backdrop" label={project.name + " case study"} onClose={onClose}>
      <article className="case-study-page" data-lenis-prevent="">
        <button className="case-study-back" type="button" onClick={onClose}><ArrowLeft size={16} /> All projects</button>
        <p className="section-label"><span className="section-label-dot" />CASE STUDY / {project.number}</p>
        <h2 id="case-study-title" className="case-study-title">{project.name}</h2>
        <p className="case-study-subtitle">{project.subtitle}</p>
        {project.demo ? <DemoVideo project={project} className="case-study-demo" /> :
         heroImage ? <img className="case-study-demo" src={heroImage.src} alt={heroImage.alt} /> : <SystemDiagram project={project} />}
        <div className="case-study-rule" />
        <div className="case-study-content">
          {(project.demo || heroImage) && <div className="case-study-demo-sticky"><SystemDiagram project={project} /></div>}
          <div className="case-study-copy">
            <section><h3>Problem</h3><p>{project.problem}</p></section>
            <section><h3>What I built</h3><p>{project.built}</p></section>
            {project.highlights && <section><h3>Engineering decisions</h3><ul className="case-highlights">{project.highlights.map((item) => <li key={item}>{item}</li>)}</ul></section>}
            <section><h3>Stack</h3><p>{project.stack.join(" · ")}</p></section>
            <section><h3>Outcome</h3><p>{project.outcome}</p></section>
          </div>
        </div>
        {gallery?.length > 0 && <section className="case-gallery">
          <h3>Product views</h3>
          <div>{gallery.map((image) => <img key={image.src} src={image.src} alt={image.alt} loading="lazy" width="1280" height="720" />)}</div>
        </section>}
        <div className="case-study-links">
          {project.live && <a href={project.live} target="_blank" rel="noreferrer">Open project <ArrowUpRight size={14} /></a>}
          {project.demo && <a href={project.demo.mp4} target="_blank" rel="noreferrer">Open recording <ArrowUpRight size={14} /></a>}
          {project.repo && <a href={project.repo} target="_blank" rel="noreferrer">View source on GitHub <ArrowUpRight size={14} /></a>}
        </div>
        <button className="case-study-close" type="button" onClick={onClose}>Close case study</button>
      </article>
    </Overlay>
  );
}

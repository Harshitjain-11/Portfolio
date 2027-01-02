import { useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import { CREDENTIALS } from "./portfolioData.js";
import Overlay from "./Overlay.jsx";

function CredentialViewer({ initial, items, onClose }) {
  const [index, setIndex] = useState(items.indexOf(initial));
  const [zoom, setZoom] = useState(false);
  const item = items[index];
  const ZoomIcon = zoom ? ZoomOut : ZoomIn;
  const change = (step) => {
    setIndex((current) => (current + step + items.length) % items.length);
    setZoom(false);
  };

  return <Overlay label="Credential viewer" className="certificate-lightbox" onClose={onClose}
    onKeyDown={(event) => {
      if (!zoom && ["ArrowLeft", "ArrowRight"].includes(event.key)) {
        event.preventDefault();
        change(event.key === "ArrowRight" ? 1 : -1);
      }
    }}>
    <div className="credential-viewer">
      <header>
        <span aria-live="polite">{item.issuer} · {index + 1} / {items.length}</span>
        <button type="button" onClick={() => change(-1)} aria-label="Previous certificate"><ChevronLeft /></button>
        <button type="button" onClick={() => change(1)} aria-label="Next certificate"><ChevronRight /></button>
        <button type="button" onClick={() => setZoom(!zoom)} aria-label={zoom ? "Fit certificate" : "Zoom certificate"}><ZoomIcon /></button>
        <button type="button" onClick={onClose} aria-label="Close certificate"><X /></button>
      </header>
      <div key={item.title} className={zoom ? "credential-paper is-zoomed" : "credential-paper"} tabIndex={zoom ? 0 : undefined}>
        <img src={item.certificate} alt={item.title + " from " + item.issuer} />
      </div>
    </div>
  </Overlay>;
}

export default function Credentials() {
  const [group, setGroup] = useState("badges");
  const [certificate, setCertificate] = useState(null);
  const items = CREDENTIALS[group];
  return <>
    <div className="credential-tabs" role="group" aria-label="Credential type">
      {["badges", "training"].map((key) => <button key={key} type="button"
        aria-pressed={group === key} onClick={() => setGroup(key)}>
        {key === "badges" ? "Badges" : "Training"} <span>{CREDENTIALS[key].length}</span>
      </button>)}
      <a href={CREDENTIALS.fullListUrl} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={16} /></a>
    </div>
    <ul className="credential-list">{items.map((item, index) => <li key={item.title}
      style={{ "--start": index / items.length, "--count": items.length }}>
      <span className="credential-issuer">{item.issuer}</span>
      <strong>{item.title}{item.label && <small className="credential-kind">{item.label}</small>}</strong>
      <time>{item.date}</time>
      <div className="credential-file">
        {item.certificate && <button type="button" className="credential-open"
          aria-label={`View ${item.title}`} onClick={() => setCertificate(item)}>
          <img src={item.thumb} alt="" loading="lazy" width="120" height="80" />View</button>}
        {item.verify && <a href={item.verify} aria-label={`Verify ${item.title} with ${item.issuer}`} target="_blank" rel="noreferrer">Verify <ArrowUpRight size={14} /></a>}
      </div>
    </li>)}</ul>
    <div className="hackathon-line"><strong>Hackathons</strong>
      <span>{CREDENTIALS.hackathons.map((item) => item.name + (item.name.includes(item.date) ? "" : " (" + item.date + ")") + " · " + item.participation).join("  /  ")}</span>
    </div>
    {certificate && <CredentialViewer initial={certificate} items={items.filter(item => item.certificate)} onClose={() => setCertificate(null)} />}
  </>;
}

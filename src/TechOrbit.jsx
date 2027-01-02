import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { assetUrl, SKILLS } from "./portfolioData.js";
import "./styles/orbit.css";

const brands = {
  python: "Python", react: "React", nodedotjs: "Node.js", flask: "Flask",
  mysql: "MySQL", git: "Git", opencv: "OpenCV", scikitlearn: "scikit-learn",
  docker: "Docker", javascript: "JavaScript", sqlite: "SQLite", github: "GitHub",
  cplusplus: "C++", mongodb: "MongoDB", railway: "Railway", express: "Express.js",
  vercel: "Vercel", html5: "HTML", css: "CSS", spacy: "spaCy",
};
const sheet = assetUrl("/tech.svg");
const bands = [
  ["opencv", "docker", "flask", "git"],
  ["react", "python", "mysql", "github", "nodedotjs", "javascript"],
  ["sqlite", "railway", "cplusplus", "mongodb"],
];
const tilt = .28;
const radius = 162;
const points = bands.flatMap((band, row) => band.map((key, index) => ({
  key, latitude: (row - 1) * .75, phase: 2 * Math.PI * (index + .28 * row) / band.length,
})));

function TechnologyGlobe({ paused }) {
  const svg = useRef(null);
  const angle = useRef(.31);
  const velocity = useRef(0);
  const [hover, setHover] = useState(null);
  useEffect(() => {
    const globe = svg.current;
    const nodes = [...globe.querySelectorAll("[data-brand]")];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame, last = 0, visible = false, lastScroll = 0;
    function draw() {
      points.forEach(({ latitude, phase }, index) => {
        const longitude = angle.current + phase;
        const depth = Math.cos(latitude) * Math.cos(longitude);
        const x = radius * Math.cos(latitude) * Math.sin(longitude);
        const y = radius * (Math.sin(latitude) * Math.cos(tilt) - depth * Math.sin(tilt));
        const node = nodes[index];
        node.setAttribute("transform", `translate(${x} ${y}) rotate(18) scale(${.96 + depth * .33})`);
        node.style.opacity = Math.min(1, .64 + depth * .58);
        node.style.pointerEvents = depth < -.15 ? "none" : "auto";
      });
    }
    function tick(now) {
      const dt = Math.min((now - last) / 1000, .05);
      last = now;
      // Scroll by a viewport to turn the globe by a third of a revolution.
      const distance = window.scrollY - lastScroll;
      lastScroll = window.scrollY;
      angle.current += dt * (.22 + velocity.current) + distance * (2 * Math.PI / 3) / window.innerHeight;
      draw();
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      draw();
      if (visible && !document.hidden && !paused && !reduced.matches && !hover) {
        lastScroll = window.scrollY;
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    observer.observe(globe);
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [paused, hover]);

  return <svg className="orbit-sphere" ref={svg} viewBox="-210 -210 420 420" aria-hidden="true"
    onPointerMove={event => {
      const box = svg.current.getBoundingClientRect();
      velocity.current = ((event.clientX - box.left) / box.width - .5) * 2;
    }}
    onPointerLeave={() => { velocity.current = 0; setHover(null); }}>
    <g className="sphere-grid">
      <path d="M-202 0h404M0 -202v404" strokeDasharray="2 5" />
      <circle r="186" strokeDasharray="1 6" />
      <path d="M-200 -8v16M200 -8v16M-8 -200h16M-8 200h16" />
    </g>
    <g transform="rotate(-18)">
      <g className="sphere-grid">
        <circle r={radius} />
        {[-.75, 0, .75].map(a =>
          <ellipse key={a} cy={radius * Math.sin(a) * Math.cos(tilt)} rx={radius * Math.cos(a)}
            ry={radius * Math.cos(a) * Math.sin(tilt)} />)}
        {[-55, 0, 55].map(a => <ellipse key={a} rx={50} ry={radius} transform={`rotate(${a})`} strokeDasharray="2 5" />)}
        <path d="M0 -182V182" />
      </g>
      <circle cy="-162" r="4" fill="var(--accent)" />
      {points.map(({ key }) => <g key={key} data-brand={key}
        onPointerEnter={event => { if (event.pointerType !== "touch") setHover(key); }}
        onPointerLeave={() => setHover(null)}>
        <circle r="23" fill="var(--bg-primary)" />
        <use href={sheet + "#" + key} x="-16" y="-16" width="32" height="32" />
      </g>)}
    </g>
    {hover && <text x="0" y="203" textAnchor="middle">{brands[hover]}</text>}
  </svg>;
}

function BrandStrip({ paused }) {
  const track = useRef(null);
  useEffect(() => {
    const element = track.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false, frame, previous = 0, speed = 28, position = 0, target = 28;
    let scrollY = window.scrollY;
    function move(now) {
      const delta = window.scrollY - scrollY;
      scrollY = window.scrollY;
      if (delta) target = Math.sign(delta) * 28;
      speed += (target + Math.max(-160, Math.min(160, delta * 9)) - speed) * .12;
      position = (position + speed * Math.min(.05, (now - previous) / 1000) + element.offsetWidth / 2) % (element.offsetWidth / 2);
      element.style.transform = `translate3d(${-position}px, 0, 0)`;
      previous = now;
      frame = requestAnimationFrame(move);
    }
    function sync() {
      cancelAnimationFrame(frame);
      if (visible && !paused && !document.hidden && !reduced.matches) {
        previous = performance.now();
        frame = requestAnimationFrame(move);
      }
    }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    observer.observe(element.parentElement);
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", sync);
    };
  }, [paused]);

  return <div className="tech-marquee" aria-hidden="true"><div ref={track} className="brand-track">
    {[0, 1].map(copy => <div key={copy}>{Object.entries(brands).map(([key, label]) =>
      <span key={key}><svg width="23" height="23"><use href={sheet + "#" + key} /></svg>{label}</span>)}</div>)}
  </div></div>;
}

export default function TechOrbit() {
  const [paused, setPaused] = useState(false);
  const Control = paused ? Play : Pause;
  return <>
    <div className="stack-stage">
      <div className="orbit-frame">
        <TechnologyGlobe paused={paused} />
        <button type="button" className="orbit-control" aria-label={paused ? "Play technology motion" : "Pause technology motion"}
          onClick={() => setPaused(value => !value)}><Control size={16} /></button>
      </div>
      <div className="stack-list">{Object.values(SKILLS).map(group => <div className="stack-row" key={group.title}>
        <h3>{group.title}</h3><p>{group.items.join(" · ")}</p>
      </div>)}</div>
    </div>
    <BrandStrip paused={paused} />
  </>;
}

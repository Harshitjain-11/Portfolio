import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Download, Moon, Sun, Menu, X
} from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";
import Lenis from "lenis";
import IntroSequence from "./IntroSequence.jsx";
import AsciiPortrait from "./AsciiPortrait.jsx";
import Mascot from "./Mascot.jsx";
import ProjectCaseStudy from "./ProjectCaseStudy.jsx";
import DemoVideo from "./DemoVideo.jsx";
import ContactSection from "./ContactSection.jsx";
import FooterSection from "./FooterSection.jsx";
import { gsapDuration, gsapEase } from "./motion/tokens.js";
import {
  IDENTITY, SOCIAL_LINKS, PROJECTS, SKILLS, CREDENTIALS,
  NAV_ITEMS
} from "./portfolioData.js";

// ── Utility Components ───────────────────────────────────────────

function SectionLabel({ children }) {
  return (
    <p className="section-label" data-reveal>
      <span className="section-label-dot" />
      {children}
    </p>
  );
}

// ── Navigation ───────────────────────────────────────────────────

function getSavedTheme() {
  return document.documentElement.dataset.theme || "dark";
}

function Navigation({ activeSection, scrolled }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState(getSavedTheme);

  useLayoutEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = (event) => {
    const next = theme === "dark" ? "light" : "dark";
    const bounds = event.currentTarget.getBoundingClientRect();
    const root = document.documentElement;
    root.style.setProperty("--theme-origin-x", `${bounds.left + bounds.width / 2}px`);
    root.style.setProperty("--theme-origin-y", `${bounds.top + bounds.height / 2}px`);
    const update = () => {
      root.dataset.theme = next;
      document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next === "light" ? "#EEEAE0" : "#0C0E10");
      setTheme(next);
      document.dispatchEvent(new Event("portfolio-theme-change"));
      try { window.localStorage.setItem("portfolio-theme", next); } catch { /* Storage may be disabled. */ }
    };
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reducedMotion && document.startViewTransition) document.startViewTransition(update);
    else {
      if (!reducedMotion) root.classList.add("theme-fade");
      update();
      window.setTimeout(() => root.classList.remove("theme-fade"), 200);
    }
  };

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="header-inner wrap">
        <a className="wordmark" href="#top" aria-label="Harshit Jain, home">
          HJ<span>.</span>
        </a>

        <nav className={`main-nav ${mobileOpen ? "is-open" : ""}`} aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={activeSection === item.href.slice(1) ? "is-active" : ""}
              onPointerMove={(event) => {
                const bounds = event.currentTarget.getBoundingClientRect();
                event.currentTarget.style.setProperty("--nav-x", `${event.clientX - bounds.left}px`);
                event.currentTarget.style.setProperty("--nav-y", `${event.clientY - bounds.top}px`);
              }}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <div className="nav-mobile-extras">
            <a href={IDENTITY.resumeUrl} className="nav-resume-btn" download>
              <Download size={14} /> Resume
            </a>
          </div>
        </nav>

        <div className="header-actions">
          <span className="availability-badge">
            <span className="availability-dot" />
            <span className="availability-text">Available</span>
          </span>
          <a href={IDENTITY.resumeUrl} className="resume-btn" download aria-label="Download resume">
            <Download size={14} />
            <span>Resume</span>
          </a>
          <button className="theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`} aria-pressed={theme === "light"}>
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button className="mobile-menu-btn" onClick={() => setMobileOpen(!mobileOpen)} aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen}>
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      <span className="nav-progress" aria-hidden="true" />
    </header>
  );
}

// ── Hero Section ─────────────────────────────────────────────────

function HeroSection() {
  return (
    <section className="hero wrap" id="top">
      <div className="hero-content">
        <div className="hero-copy">
          <h1 data-reveal><span>AI chatbots, RAG &amp;</span><span>full-stack products</span><span className="hero-h1-tail">built to ship.</span></h1>

          <p className="hero-description" data-reveal>
            {IDENTITY.heroDescription}
          </p>

          <p className="hero-proof" data-reveal>CampusAssist on Railway. DINEaus: ordering, booking and AI chat.</p>

          <div className="hero-ctas" data-reveal>
            <a className="btn-primary hire-cta" href="#contact">
              Hire me <ArrowUpRight size={16} />
            </a>
            <a className="btn-secondary" href={IDENTITY.resumeUrl} download>
              <Download size={16} /> Resume
            </a>
          </div>

          <div className="hero-social" data-reveal>
            <span className="hero-open-status">Open to full-time roles &amp; freelance</span>
            <a href={SOCIAL_LINKS.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
            <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
          </div>
        </div>

        <div className="hero-visual"><AsciiPortrait /></div>
      </div>

      <a className="scroll-indicator" href="#about" data-reveal>
        <span>SCROLL TO EXPLORE</span>
        <ArrowDown size={14} />
      </a>
    </section>
  );
}

// ── About Section ────────────────────────────────────────────────

function AboutSection() {
  return (
    <section className="about-section wrap" id="about">
      <SectionLabel>ABOUT</SectionLabel>
      <div className="about-editorial"><h2 data-reveal data-scramble>Useful software starts with a clear problem.</h2>
        <div className="about-copy">
          <p>I&apos;m Harshit, a developer in Gwalior, India. I build practical AI features and full-stack products around them.</p>
          <p>My recent work spans an NLP enquiry assistant, a restaurant ordering and booking product, and a Flask/OpenCV vision tool.</p>
          <p>I care about the complete path from a user&apos;s question to a system that answers it reliably — including the interface, integration, and deployment.</p>
          <p>I&apos;m looking for a full-time engineering role and well-scoped freelance projects.</p>
        </div>
      </div>
    </section>
  );
}

function SkillsSection() {
  return <section className="skills-section wrap" id="stack"><SectionLabel>STACK</SectionLabel>
    <div className="skills-header"><h2 data-reveal data-scramble>Tools used in shipped work.</h2><p data-reveal>A grouped working stack, without ratings or proficiency bars.</p></div>
    <div className="stack-list">{Object.values(SKILLS).map((group) => <div className="stack-row" key={group.title}><h3>{group.title}</h3><p>{group.items.join(" · ")}</p></div>)}</div>
    <TechMarquee />
  </section>;
}

function TechMarquee() {
  const track = useRef(null);
  useEffect(() => {
    if (!track.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    let previous = window.scrollY;
    const update = () => {
      const next = window.scrollY;
      const velocity = Math.min(8, Math.abs(next - previous));
      track.current?.style.setProperty("--marquee-duration", `${Math.max(10, 34 - velocity * 2)}s`);
      track.current?.style.setProperty("--marquee-direction", next >= previous ? "normal" : "reverse");
      previous = next;
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  const tools = Object.values(SKILLS).flatMap((group) => group.items);
  return <div className="tech-marquee" aria-label="Technology used in projects"><div ref={track} className="tech-marquee-track">{[...tools, ...tools].map((tool, index) => <span key={`${tool}-${index}`}>{tool}</span>)}</div></div>;
}

function ContextCursor() {
  const cursor = useRef(null);
  useEffect(() => {
    const node = cursor.current;
    if (!node || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return undefined;
    const x = gsap.quickTo(node, "x", { duration: 0.18, ease: "power3" });
    const y = gsap.quickTo(node, "y", { duration: 0.18, ease: "power3" });
    const move = (event) => { x(event.clientX); y(event.clientY); };
    const over = (event) => {
      const target = event.target.closest?.("[data-cursor-label]");
      node.textContent = target?.dataset.cursorLabel || "";
      node.classList.toggle("is-active", Boolean(target));
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over);
    return () => { window.removeEventListener("pointermove", move); document.removeEventListener("pointerover", over); };
  }, []);
  return <div ref={cursor} className="context-cursor" aria-hidden="true" />;
}

function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);
  const closeCaseStudy = React.useCallback(() => {
    if (!selectedProject) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = reduced ? null : Flip.getState('[data-flip-id="project-' + selectedProject.id + '"]');
    const projectId = selectedProject.id;
    setSelectedProject(null);
    requestAnimationFrame(() => document.querySelector('[data-project-id="' + projectId + '"]')?.focus());
    if (state) requestAnimationFrame(() => Flip.from(state, { duration: gsapDuration.sharedLayout, ease: gsapEase.editorial, absolute: true }));
  }, [selectedProject]);
  const openProject = (project) => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = reduced ? null : Flip.getState('[data-project-id="' + project.id + '"]');
    setSelectedProject(project);
    if (state) requestAnimationFrame(() => Flip.from(state, { duration: gsapDuration.sharedLayout, ease: gsapEase.editorial, absolute: true }));
  };
  return <section className="projects-section wrap" id="projects"><SectionLabel>{`SELECTED WORK / ${String(PROJECTS.length).padStart(2, "0")}`}</SectionLabel>
    <div className="projects-header"><h2 data-reveal data-scramble>Three projects. Three problems worth solving.</h2><p data-reveal>Open a case study for the problem, implementation, stack, and current outcome.</p></div>
    {!selectedProject && <div className="project-list" data-reveal>{PROJECTS.map((project) => <button className="project-row" data-cursor-label="View" type="button" key={project.id} data-project-id={project.id} data-flip-id={'project-' + project.id} onClick={() => openProject(project)}>
      <span className="project-row-number">{project.number}</span><span className="project-row-main"><strong>{project.name}</strong><small>{project.subtitle}</small></span><span className="project-row-type">{project.category}</span><ArrowUpRight size={18} aria-hidden="true" />
      {project.demo && <DemoVideo project={project} preview />}
    </button>)}</div>}
    {selectedProject && <ProjectCaseStudy project={selectedProject} onClose={closeCaseStudy} />}
  </section>;
}

function ServicesSection() {
  const processViewport = useRef(null);
  const processTrack = useRef(null);
  const offers = [
    { title: "Business AI chatbot", detail: "A conversational assistant for FAQs, enquiries, or a defined customer workflow." },
    { title: "RAG over your documents", detail: "Search and grounded answers across a set of internal or customer-facing documents." },
    { title: "Full-stack web product", detail: "A focused web app with the interface, APIs, data model, and deployment path connected." },
    { title: "Computer-vision utility", detail: "A browser-facing detection or recognition workflow built around an agreed image or video task." },
  ];
  const steps = ["Scope the user problem", "Map the data and system", "Build in reviewable slices", "Test, deploy, and hand over"];
  useLayoutEffect(() => {
    const viewport = processViewport.current;
    const track = processTrack.current;
    if (!viewport || !track || window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.matchMedia("(max-width: 768px)").matches) return undefined;
    gsap.registerPlugin(ScrollTrigger);
    const tween = gsap.to(track, {
      x: () => Math.min(0, viewport.clientWidth - track.scrollWidth),
      ease: "none",
      scrollTrigger: {
        trigger: viewport,
        start: "top top+=96",
        end: () => "+=" + Math.max(0, track.scrollWidth - viewport.clientWidth),
        pin: true,
        scrub: gsapDuration.processScrub,
        invalidateOnRefresh: true,
      },
    });
    return () => { tween.scrollTrigger?.kill(); tween.kill(); };
  }, []);

  return <section className="services-section wrap" id="services"><SectionLabel>SERVICES / FREELANCE</SectionLabel>
    <div className="services-heading"><h2 data-reveal data-scramble>Small, clear engagements.</h2><p data-reveal>Every build starts with a short scope, clear milestones, and a written estimate.</p></div>
    <div className="service-list">{offers.map((offer, index) => <article className="service-row" key={offer.title}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{offer.title}</h3><p>{offer.detail}</p></div></article>)}</div>
    <div className="process-pin" ref={processViewport} aria-label="Four-step delivery process"><div className="process-strip" ref={processTrack}>{steps.map((step, index) => <div className="process-step" key={step}><span>{String(index + 1).padStart(2, "0")}</span><strong>{step}</strong></div>)}</div></div>
    <a className="btn-primary" href="#contact">Start a project <ArrowUpRight size={16} /></a>
  </section>;
}

function CredentialsSection() {
  const [certificate, setCertificate] = useState(null);
  const [zoomed, setZoomed] = useState(false);
  const lightboxRef = useRef(null);
  const closeLightbox = () => setCertificate(null);
  useEffect(() => {
    if (!certificate) return undefined;
    const certified = CREDENTIALS.items.filter((item) => item.certificate);
    const onKeyDown = (event) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        const index = certified.indexOf(certificate);
        setCertificate(certified[(index + (event.key === "ArrowRight" ? 1 : -1) + certified.length) % certified.length]);
      }
      if (event.key === "Tab") {
        const items = [...lightboxRef.current.querySelectorAll("button, a[href]")];
        const first = items[0]; const last = items.at(-1);
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    lightboxRef.current?.querySelector(".certificate-lightbox-close")?.focus();
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [certificate]);

  return <section className="credentials-section wrap" id="credentials"><SectionLabel>CREDENTIALS</SectionLabel>
    <div className="credentials-header"><h2 data-reveal data-scramble>Credentials &amp; participation.</h2></div>
    <ul className="credential-list">{CREDENTIALS.items.map((item) => <li key={item.title}>
      <span className="credential-issuer">{item.issuer}</span>
      <strong>{item.title}{item.label && <small className="credential-kind">{item.label}</small>}</strong>
      <time>{item.date}</time>
      <span className="credential-file">{item.certificate
        ? <button type="button" data-cursor-label="Open" className="credential-open" onClick={() => { setZoomed(false); setCertificate(item); }}><img src={item.thumb} alt="" loading="lazy" width="120" height="80" />View certificate</button>
        : null}</span>
    </li>)}</ul>
    <div className="hackathon-line"><strong>Hackathons</strong><span>{CREDENTIALS.hackathons.map((item) => `${item.name} (${item.date}, ${item.participation.toLowerCase()})`).join(" · ")}</span></div>
    <a className="credentials-link" href={CREDENTIALS.fullListUrl || "#credentials"} onClick={CREDENTIALS.fullListUrl ? undefined : (event) => event.preventDefault()} aria-disabled={!CREDENTIALS.fullListUrl}>Full list on LinkedIn <span>{CREDENTIALS.fullListUrl || "TODO — LinkedIn URL"}</span> <ArrowUpRight size={13} /></a>
    {certificate && <div className="certificate-lightbox" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeLightbox(); }}>
      <section ref={lightboxRef} className="certificate-lightbox-panel" role="dialog" aria-modal="true" aria-label={`${certificate.title} certificate`}>
        <button type="button" className="certificate-lightbox-close" onClick={closeLightbox} aria-label="Close certificate">Close <X size={16} /></button>
        <button type="button" className="certificate-zoom" onClick={() => setZoomed((value) => !value)}>{zoomed ? "Fit" : "Zoom"}</button>
        <button type="button" className="certificate-prev" onClick={() => { const list = CREDENTIALS.items.filter((item) => item.certificate); setCertificate(list[(list.indexOf(certificate) - 1 + list.length) % list.length]); }}>Previous</button>
        <button type="button" className="certificate-next" onClick={() => { const list = CREDENTIALS.items.filter((item) => item.certificate); setCertificate(list[(list.indexOf(certificate) + 1) % list.length]); }}>Next</button>
        <img className={zoomed ? "is-zoomed" : ""} src={certificate.certificate} alt={`${certificate.title} certificate from ${certificate.issuer}`} />
        {certificate.certificate.toLowerCase().endsWith(".pdf") && <a href={certificate.certificate} target="_blank" rel="noreferrer">Open PDF</a>}
      </section>
    </div>}
  </section>;
}

export default function App() {
  const mainRef = useRef(null);
  const [activeSection, setActiveSection] = useState("top");
  const [scrolled, setScrolled] = useState(false);
  const [introActive, setIntroActive] = useState(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    try { return window.sessionStorage.getItem("hj-intro-seen") !== "1"; } catch { return true; }
  });

  function finishIntro() {
    try { window.sessionStorage.setItem("hj-intro-seen", "1"); } catch { /* Session storage can be disabled. */ }
    setIntroActive(false);
  }

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const lenis = new Lenis({ autoRaf: false, smoothWheel: true });
    const tick = (time) => { lenis.raf(time * 1000); ScrollTrigger.update(); };
    const stop = () => lenis.stop();
    const start = () => lenis.start();
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    window.addEventListener("portfolio-scroll-lock", stop);
    window.addEventListener("portfolio-scroll-unlock", start);
    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener("portfolio-scroll-lock", stop);
      window.removeEventListener("portfolio-scroll-unlock", start);
      lenis.destroy();
    };
  }, []);

  // Section tracking + scroll progress
  useEffect(() => {
    const sectionIds = ["top", "projects", "services", "stack", "about", "credentials", "contact"];
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

    const observer = new IntersectionObserver((entries) => {
      const current = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (current) setActiveSection(current.target.id);
    }, { rootMargin: "-28% 0px -58% 0px", threshold: [0, 0.15, 0.35, 0.6] });

    sections.forEach((section) => observer.observe(section));

    const updateScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      document.documentElement.style.setProperty("--scroll-progress", progress);
      setScrolled(window.scrollY > 60);
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  // GSAP scroll animations
  useLayoutEffect(() => {
    const root = mainRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger, Flip);
    let refreshFrame = 0;
    let cleanupMagnet = () => {};

    const context = gsap.context(() => {
      gsap.to(".ascii-portrait", {
        "--photo-reveal": 1,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "center top", end: "bottom top", scrub: true },
      });
      // Animate section headings
      const sectionTitles = gsap.utils.toArray("section:not(.hero) h2[data-reveal]");
      const titleSet = new Set(sectionTitles);
      sectionTitles.forEach((heading) => {
        gsap.fromTo(heading,
          { autoAlpha: 0, y: 0, scale: 1, filter: "none", clipPath: "inset(0 0 100% 0)" },
          {
            autoAlpha: 1, y: 0, scale: 1, filter: "none", clipPath: "inset(0 0 0% 0)",
            duration: gsapDuration.heading, ease: gsapEase.editorial,
            scrollTrigger: { trigger: heading, start: "top 82%", toggleActions: "play none none reverse", fastScrollEnd: true },
          },
        );
      });

      gsap.utils.toArray("h2[data-scramble]").forEach((heading) => {
        const original = heading.textContent;
        const alphabet = "#*+=:.ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
        heading.setAttribute("aria-label", original);
        ScrollTrigger.create({
          trigger: heading,
          start: "top 88%",
          end: "top 52%",
          scrub: true,
          onUpdate: (self) => {
            const settled = Math.floor(self.progress * original.length);
            heading.textContent = Array.from(original, (character, index) => {
              if (character === " " || index < settled) return character;
              return alphabet[(index * 17 + Math.floor(self.progress * 29)) % alphabet.length];
            }).join("");
          },
          onLeave: () => { heading.textContent = original; },
          onLeaveBack: () => { heading.textContent = original; },
        });
      });

      // Animate all other data-reveal elements
      gsap.utils.toArray("[data-reveal]").filter((el) => !titleSet.has(el)).forEach((el, i) => {
        const isHero = el.closest(".hero");
        gsap.fromTo(el,
          { autoAlpha: 0, y: isHero ? 22 : 42, x: isHero ? 0 : 8, scale: isHero ? 1 : 0.99, filter: isHero ? "blur(7px)" : "blur(8px)" },
          {
            autoAlpha: 1, y: 0, x: 0, scale: 1, filter: "blur(0px)",
            duration: isHero ? gsapDuration.heroReveal : gsapDuration.sectionReveal,
            delay: isHero ? i * 0.09 : Math.min(i % 4, 3) * 0.055,
            ease: gsapEase.editorial,
            scrollTrigger: { trigger: el, start: isHero ? "top 88%" : "top 84%", toggleActions: "play none none reverse", fastScrollEnd: true },
          },
        );
      });

      refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());

      const hireCta = root.querySelector(".hire-cta");
      if (hireCta && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        const moveMagnet = (event) => {
          const bounds = hireCta.getBoundingClientRect();
          gsap.to(hireCta, { x: (event.clientX - bounds.left - bounds.width / 2) * 0.12, y: (event.clientY - bounds.top - bounds.height / 2) * 0.16, duration: gsapDuration.magneticReturn, ease: gsapEase.standard, overwrite: true });
        };
        const resetMagnet = () => gsap.to(hireCta, { x: 0, y: 0, duration: gsapDuration.magneticReturn, ease: gsapEase.editorial, overwrite: true });
        hireCta.addEventListener("pointermove", moveMagnet);
        hireCta.addEventListener("pointerleave", resetMagnet);
        cleanupMagnet = () => {
          hireCta.removeEventListener("pointermove", moveMagnet);
          hireCta.removeEventListener("pointerleave", resetMagnet);
        };
      }
    }, root);

    return () => { cancelAnimationFrame(refreshFrame); cleanupMagnet(); context.revert(); };
  }, []);

  return (
    <main ref={mainRef}>
      {introActive && <IntroSequence onComplete={finishIntro} />}

      <Navigation activeSection={activeSection} scrolled={scrolled} />
      <HeroSection />
      <ProjectsSection />
      <ServicesSection />
      <SkillsSection />
      <AboutSection />
      <CredentialsSection />
      <ContactSection />
      <Mascot />
      <ContextCursor />
      <FooterSection />
    </main>
  );
}

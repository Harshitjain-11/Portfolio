import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Download, Moon, Sun, Menu, X
} from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import IntroSequence from "./IntroSequence.jsx";
import SectionMark from "./SectionMark.jsx";
import HeroPortrait from "./HeroPortrait.jsx";
import TechOrbit from "./TechOrbit.jsx";
import ProjectList from "./ProjectRow.jsx";
import Credentials from "./Credentials.jsx";
import ContactSection from "./ContactSection.jsx";
import FooterSection from "./FooterSection.jsx";
import { gsapDuration, gsapEase } from "./motion/tokens.js";
import {
  IDENTITY, SOCIAL_LINKS, PROJECTS,
  NAV_ITEMS
} from "./portfolioData.js";

const ProjectCaseStudy = lazy(() => import("./ProjectCaseStudy.jsx"));
const Mascot = lazy(() => import("./Mascot.jsx"));

// ── Utility Components ───────────────────────────────────────────

function SectionLabel({ children, type }) {
  return (
    <p className="section-label" data-reveal>
      <span className="section-label-dot" />
      {children}
      <SectionMark type={type} />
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
  const toggle = useRef(null);
  useEffect(() => {
    if (!mobileOpen) return;
    const close = (event) => {
      if (event.key === "Escape") { setMobileOpen(false); toggle.current?.focus(); }
    };
    const desktop = window.matchMedia("(min-width: 769px)");
    const hide = () => setMobileOpen(false);
    desktop.addEventListener("change", hide);
    document.addEventListener("keydown", close);
    return () => {
      desktop.removeEventListener("change", hide);
      document.removeEventListener("keydown", close);
    };
  }, [mobileOpen]);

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

        <nav className={`main-nav ${mobileOpen ? "is-open" : ""}`} aria-label="Main navigation" data-lenis-prevent={mobileOpen ? "" : undefined}>
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={activeSection === item.href.slice(1) ? "location" : undefined}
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
          <button ref={toggle} className="mobile-menu-btn" onClick={() => setMobileOpen(!mobileOpen)} aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen}>
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      <span className="nav-progress" aria-hidden="true" />
    </header>
  );
}

// ── Hero Section ─────────────────────────────────────────────────

function HeroSection({ introActive }) {
  return (
    <section className="hero wrap" id="top">
      <div className="hero-content">
        <div className="hero-copy">
          <p className="hero-kicker"><span className="section-label-dot" /> HARSHIT JAIN / AI &amp; FULL-STACK ENGINEER</p>
          <h1 data-reveal><span>AI chatbots, RAG &amp; </span><span>full-stack products </span><span className="hero-h1-tail">built to ship.</span></h1>

          <p className="hero-description" data-reveal>
            {IDENTITY.heroDescription}
          </p>

          <p className="hero-proof" data-reveal>Based in {IDENTITY.location}.</p>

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

        <div className="hero-visual"><HeroPortrait introActive={introActive} /></div>
      </div>

      <a className="scroll-indicator" href="#projects" data-reveal>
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
      <SectionLabel type="about">ABOUT</SectionLabel>
      <div className="about-editorial"><h2 data-reveal>Useful software starts with a clear problem.</h2>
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
  return <section className="skills-section wrap" id="stack"><SectionLabel type="stack">STACK</SectionLabel>
    <div className="skills-header"><h2 data-reveal>Tools behind the work.</h2></div>
    <TechOrbit />
  </section>;
}

function ProjectsSection() {
  const projectFromHash = () => {
    const id = window.location.hash.match(/^#case\/([a-z0-9-]+)$/)?.[1];
    return PROJECTS.find((project) => project.id === id) || null;
  };
  const [selectedProject, setSelectedProject] = useState(projectFromHash);
  useEffect(() => {
    const sync = () => setSelectedProject(projectFromHash());
    window.addEventListener("popstate", sync);
    window.addEventListener("hashchange", sync);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener("hashchange", sync);
    };
  }, []);
  function closeCaseStudy() {
    if (window.history.state?.portfolioCase) window.history.back();
    else {
      window.history.replaceState(null, "", "#projects");
      setSelectedProject(null);
      requestAnimationFrame(() => {
        const row = document.querySelector('[data-project-id="' + selectedProject.id + '"]');
        row?.scrollIntoView({ block: "center" });
        row?.focus({ preventScroll: true });
      });
    }
  }
  function openProject(project) {
    window.history.pushState({ portfolioCase: true }, "", `#case/${project.id}`);
    setSelectedProject(project);
  }
  return <section className="projects-section wrap" id="projects"><SectionLabel type="projects">{`SELECTED WORK / ${String(PROJECTS.length).padStart(2, "0")}`}</SectionLabel>
    <div className="projects-header"><h2 data-reveal>Selected systems.</h2><p data-reveal>Explore the demos, architecture and decisions behind each project.</p></div>
    <ProjectList projects={PROJECTS} onOpen={openProject} disabled={Boolean(selectedProject)} />
    {selectedProject && <Suspense fallback={<div className="case-loading" role="status">Opening case study…</div>}>
      <ProjectCaseStudy key={selectedProject.id} project={selectedProject} onClose={closeCaseStudy} />
    </Suspense>}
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
    if (!viewport || !track) return undefined;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(min-width: 769px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.to(track, {
        x: () => Math.min(0, viewport.clientWidth - track.scrollWidth),
        ease: "none",
        scrollTrigger: {
          trigger: viewport, start: "top top+=96",
          end: () => "+=" + Math.max(1, track.scrollWidth - viewport.clientWidth),
          pin: true, scrub: gsapDuration.processScrub, invalidateOnRefresh: true,
        },
      });
    });
    return () => mm.revert();
  }, []);

  return <section className="services-section wrap" id="services"><SectionLabel type="services">SERVICES / FREELANCE</SectionLabel>
    <div className="services-heading"><h2 data-reveal>Small, clear engagements.</h2><p data-reveal>Every build starts with a short scope, clear milestones, and a written estimate.</p></div>
    <div className="service-list">{offers.map((offer, index) => <article className="service-row" key={offer.title}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{offer.title}</h3><p>{offer.detail}</p></div></article>)}</div>
    <div className="process-pin" ref={processViewport} aria-label="Four-step delivery process"><div className="process-strip" ref={processTrack}>{steps.map((step, index) => <div className="process-step" key={step}><span>{String(index + 1).padStart(2, "0")}</span><strong>{step}</strong></div>)}</div></div>
    <a className="btn-primary" href="#contact">Start a project <ArrowUpRight size={16} /></a>
  </section>;
}

function CredentialsSection() {
  return <section className="credentials-section wrap" id="credentials">
    <SectionLabel type="credentials">CREDENTIALS</SectionLabel>
    <div className="credentials-header"><h2 data-reveal>Badges &amp; training.</h2></div>
    <Credentials />
  </section>;
}

export default function App() {
  const mainRef = useRef(null);
  const [loadMascot, setLoadMascot] = useState(false);
  const [activeSection, setActiveSection] = useState("top");
  const [scrolled, setScrolled] = useState(false);
  const [introActive, setIntroActive] = useState(() => {
    if (window.location.hash || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    try { return window.sessionStorage.getItem("hj-intro-seen") !== "1"; } catch { return true; }
  });

  function finishIntro() {
    try { window.sessionStorage.setItem("hj-intro-seen", "1"); } catch { /* Session storage can be disabled. */ }
    setIntroActive(false);
  }

  useEffect(() => {
    const timer = window.setTimeout(() => setLoadMascot(true), 1800);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const lenis = new Lenis({ autoRaf: false, smoothWheel: true, anchors: { immediate: true } });
    if (document.querySelector("dialog[open]")) lenis.stop();
    lenis.on("scroll", ScrollTrigger.update);
    const tick = () => lenis.raf(performance.now());
    const stop = () => lenis.stop();
    const start = () => lenis.start();
    gsap.ticker.add(tick);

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

    const updateScroll = () => {
      // A single reading line keeps navigation and Bit in sync, even over pinned content.
      const line = window.innerHeight * .36;
      const current = sections.filter(section => section.getBoundingClientRect().top <= line).at(-1);
      setActiveSection(current?.id || "top");
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      document.documentElement.style.setProperty("--scroll-progress", progress);
      setScrolled(window.scrollY > 60);
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);

    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  // GSAP scroll animations
  useLayoutEffect(() => {
    const root = mainRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    let refreshFrame = 0;
    let cleanupMagnet = () => {};

    const context = gsap.context(() => {
      gsap.utils.toArray(".section-mark path").forEach((path) => {
        gsap.fromTo(path, { strokeDashoffset: 1 }, {
          strokeDashoffset: 0, ease: "none",
          scrollTrigger: { trigger: path.closest("section"), start: "top 92%", end: "top 48%", scrub: true },
        });
      });
      // Animate section headings
      const sectionTitles = gsap.utils.toArray("section:not(.hero) h2[data-reveal]");
      const titleSet = new Set(sectionTitles);
      sectionTitles.forEach((heading) => {
        gsap.fromTo(heading,
          { opacity: 1, y: 0, scale: 1, filter: "none", clipPath: "inset(0 0 100% 0)" },
          {
            opacity: 1, y: 0, scale: 1, filter: "none", clipPath: "inset(0 0 0% 0)",
            duration: gsapDuration.sectionHeading, ease: gsapEase.editorial, clearProps: "clipPath,transform,filter",
            scrollTrigger: { trigger: heading, start: "top 94%", once: true, fastScrollEnd: true },
          },
        );
      });

      // Keep content readable while revealing it. React owns all heading text.
      gsap.utils.toArray("[data-reveal]").filter((el) => !titleSet.has(el)).forEach((el, i) => {
        const isHero = el.closest(".hero");
        gsap.fromTo(el,
          { opacity: 0.75, y: isHero ? 8 : 14 },
          {
            opacity: 1, y: 0,
            duration: isHero ? gsapDuration.heroReveal : gsapDuration.sectionReveal,
            delay: isHero ? Math.min(i, 3) * 0.035 : 0,
            ease: gsapEase.editorial,
            scrollTrigger: { trigger: el, start: isHero ? "top 98%" : "top 90%", once: true, fastScrollEnd: true },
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
      <HeroSection introActive={introActive} />
      <ProjectsSection />
      <ServicesSection />
      <SkillsSection />
      <AboutSection />
      <CredentialsSection />
      <ContactSection />
      {loadMascot && <Suspense fallback={null}><Mascot section={activeSection} /></Suspense>}
      <FooterSection />
    </main>
  );
}

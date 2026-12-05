import React, { useEffect, useLayoutEffect, useRef, useState, lazy, Suspense } from "react";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail,
  Download, Moon, Sun, Menu, X, ChevronRight,
  Code, Brain, Globe, Database, Wrench, Sparkles, Eye, Search,
  Layers, Server
} from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import IntroSequence from "./IntroSequence.jsx";
import ProjectConstellation from "./ProjectConstellation.jsx";
import CredentialCarousel from "./CredentialCarousel.jsx";
import ContactSection from "./ContactSection.jsx";
import FooterSection from "./FooterSection.jsx";
import { gsapDuration, gsapEase } from "./motion/tokens.js";
import {
  IDENTITY, SOCIAL_LINKS, PROJECTS, SKILLS, CREDENTIALS,
  NAV_ITEMS, JOURNEY, CURRENT_FOCUS
} from "./portfolioData.js";

// Lazy load heavy 3D component
const NeuralNetwork3D = lazy(() => import("./NeuralNetwork3D.jsx"));

// ── Utility Components ───────────────────────────────────────────

function SectionLabel({ children }) {
  return (
    <p className="section-label" data-reveal>
      <span className="section-label-dot" />
      {children}
    </p>
  );
}

function SkillIcon({ name, size = 20 }) {
  const icons = { code: Code, brain: Brain, globe: Globe, database: Database, wrench: Wrench, sparkles: Sparkles, eye: Eye, search: Search, layers: Layers, server: Server };
  const Icon = icons[name] || Code;
  return <Icon size={size} />;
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

function HeroSection({ introDone }) {
  return (
    <section className="hero wrap" id="top">
      <div className="hero-content">
        <div className="hero-copy">
          <div className="hero-status" data-reveal>
            <span className="status-badge">
              <span className="status-dot" />
              {IDENTITY.availability.toUpperCase()}
            </span>
          </div>

          <h1 data-reveal>
            Building <span className="accent-word">Intelligent</span>
            <br />Solutions for a
            <br />Smarter Future.
          </h1>

          <p className="hero-description" data-reveal>
            {IDENTITY.heroDescription}
          </p>

          <div className="hero-ctas" data-reveal>
            <a className="btn-primary" href="#projects">
              Explore My Work <ChevronRight size={16} />
            </a>
            <a className="btn-secondary" href={IDENTITY.resumeUrl} download>
              <Download size={16} /> Download Resume
            </a>
            <a className="btn-ghost" href="#contact">
              Let&apos;s Connect <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="hero-social" data-reveal>
            <a href={SOCIAL_LINKS.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
            <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
            <a href={`mailto:${SOCIAL_LINKS.email}`} aria-label="Email"><Mail size={18} /></a>
          </div>

          <div className="hero-credibility" data-reveal>
            <span><Brain size={14} /> AI & Machine Learning</span>
            <span><Globe size={14} /> Full-Stack Development</span>
            <span><Code size={14} /> Software Engineering</span>
          </div>
        </div>

        <div className="hero-visual">
          <Suspense fallback={<div className="neural-fallback" />}>
            <NeuralNetwork3D active={introDone} className="neural-canvas" />
          </Suspense>
        </div>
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
      <SectionLabel>ABOUT ME</SectionLabel>
      <div className="about-grid">
        <div className="about-copy">
          <h2 className="skiper-scroll-text">Beyond the <span>Code.</span></h2>
          <p data-reveal>
            My journey into Computer Science began with a fascination for how software can solve real problems.
            Specializing in AI & Machine Learning at ITM Gwalior, I&apos;ve channeled that curiosity into building
            practical applications — from NLP chatbots that handle college enquiries to computer vision systems
            that work with consumer hardware.
          </p>
          <p data-reveal>
            I believe the best engineering comes from understanding the problem deeply before writing a single
            line of code. Whether it&apos;s designing intent classification for multilingual queries or architecting
            microservice communication between Python and Node.js, I focus on solutions that actually work
            in the real world.
          </p>
          <p data-reveal>
            Right now, I&apos;m exploring the intersection of large language models and practical software engineering,
            building the bridge between AI research and products people can use.
          </p>
        </div>

        <div className="about-portrait" data-reveal>
          <div className="portrait-frame">
            <img src="/portrait.jpg" alt="Portrait of Harshit Jain" loading="lazy" />
            <div className="portrait-overlay">
              <span className="portrait-label">HJ / 2026</span>
            </div>
          </div>
        </div>

        <div className="about-info-grid" data-reveal>
          <div className="info-card">
            <span className="info-label">EDUCATION</span>
            <strong>{IDENTITY.education.degree}</strong>
            <small>{IDENTITY.education.specialization}</small>
          </div>
          <div className="info-card">
            <span className="info-label">UNIVERSITY</span>
            <strong>{IDENTITY.education.university}</strong>
            <small>{IDENTITY.education.period}</small>
          </div>
          <div className="info-card">
            <span className="info-label">FOCUS AREAS</span>
            <strong>AI, ML, NLP, Computer Vision</strong>
            <small>Applied systems & full-stack</small>
          </div>
          <div className="info-card">
            <span className="info-label">LOCATION</span>
            <strong>{IDENTITY.location}</strong>
            <small>{IDENTITY.availability}</small>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Skills Section ───────────────────────────────────────────────

function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState("aiml");

  return (
    <section className="skills-section wrap" id="skills">
      <SectionLabel>TECHNICAL SKILLS</SectionLabel>
      <div className="skills-header">
        <h2 data-reveal>Tools I <span>Build With.</span></h2>
        <p data-reveal>Technologies backed by real project experience — no fake percentages, just honest capability.</p>
      </div>

      <div className="skills-bento" data-reveal>
        {Object.entries(SKILLS).map(([key, category]) => (
          <button
            key={key}
            className={`skill-card ${activeCategory === key ? "is-active" : ""}`}
            onClick={() => setActiveCategory(key)}
            style={{ "--card-accent": category.color }}
          >
            <div className="skill-card-header">
              <SkillIcon name={category.icon} size={22} />
              <span className="skill-card-title">{category.title}</span>
            </div>
            <div className="skill-card-items">
              {category.items.map((item) => (
                <span key={item} className="skill-tag">{item}</span>
              ))}
            </div>
            <div className="skill-card-glow" aria-hidden="true" />
          </button>
        ))}
      </div>
    </section>
  );
}

// ── Projects Section ─────────────────────────────────────────────

function ProjectsSection() {
  const [filter, setFilter] = useState("all");
  const filtered = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section className="projects-section wrap" id="projects">
      <SectionLabel>FEATURED PROJECTS</SectionLabel>
      <div className="projects-header">
        <h2 data-reveal>Built to Work <span>in the Real World.</span></h2>
        <p data-reveal>Every project solves a real problem. Select one to explore its architecture, engineering decisions, and implementation details.</p>
      </div>

      <div className="project-filters" data-reveal>
        <button className={filter === "all" ? "is-active" : ""} onClick={() => setFilter("all")}>All Projects</button>
        <button className={filter === "ai" ? "is-active" : ""} onClick={() => setFilter("ai")}>AI & ML</button>
        <button className={filter === "fullstack" ? "is-active" : ""} onClick={() => setFilter("fullstack")}>Full-Stack</button>
      </div>

      <div data-reveal>
        <ProjectConstellation projects={filtered} />
      </div>
    </section>
  );
}

// ── Journey Section ──────────────────────────────────────────────

function JourneySection() {
  const typeColors = {
    education: "var(--accent)",
    internship: "var(--accent)",
    project: "var(--accent)",
    certification: "var(--accent)",
    badge: "var(--text-primary)",
  };

  return (
    <section className="journey-section wrap" id="journey">
      <SectionLabel>MY JOURNEY</SectionLabel>
      <div className="journey-header">
        <h2 data-reveal>Learning by <span>Building.</span></h2>
        <p data-reveal>A timeline of education, projects, internships, and certifications that shaped my engineering journey.</p>
      </div>

      <div className="timeline" data-reveal>
        <div className="timeline-line" aria-hidden="true" />
        {JOURNEY.slice().reverse().map((item, index) => (
          <div className="timeline-item" key={`${item.title}-${index}`} data-reveal>
            <div className="timeline-marker" style={{ "--marker-color": typeColors[item.type] || "var(--accent)" }}>
              <span className="timeline-dot" />
            </div>
            <div className="timeline-content">
              <div className="timeline-meta">
                <span className="timeline-year">{item.year}</span>
                <span className="timeline-type" style={{ color: typeColors[item.type] }}>{item.type.toUpperCase()}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ── Credentials Section ──────────────────────────────────────────

function CredentialsSection() {
  const credentials = [...CREDENTIALS.certifications, ...CREDENTIALS.internships, ...CREDENTIALS.badges];
  const [credFilter, setCredFilter] = useState("all");

  const filtered = credFilter === "all"
    ? credentials
    : credentials.filter((c) => c.type.includes(credFilter));

  const getProfileUrl = (item) => {
    const issuer = item.issuer.toLowerCase();
    if (issuer.includes("google")) return SOCIAL_LINKS.googleSkills;
    if (issuer.includes("salesforce")) return SOCIAL_LINKS.salesforce;
    if (issuer.includes("oracle") || issuer.includes("uipath")) return SOCIAL_LINKS.credly;
    return SOCIAL_LINKS.linkedin;
  };

  return (
    <section className="credentials-section wrap" id="credentials">
      <SectionLabel>CERTIFICATIONS & ACHIEVEMENTS</SectionLabel>
      <div className="credentials-header">
        <h2 data-reveal>Progress, with <span>Receipts.</span></h2>
        <p data-reveal>Credentials rotate gently on their own — drag, click, or pause to take a closer look.</p>
      </div>

      <div className="credential-profile-links" data-reveal>
        {CREDENTIALS.profiles.map((profile) => (
          <a key={profile.platform} href={profile.url} target="_blank" rel="noreferrer">
            {profile.platform} <ArrowUpRight size={13} />
          </a>
        ))}
      </div>

      <div className="credential-filters" data-reveal>
        <button className={credFilter === "all" ? "is-active" : ""} onClick={() => setCredFilter("all")}>All</button>
        <button className={credFilter === "certification" ? "is-active" : ""} onClick={() => setCredFilter("certification")}>Certifications</button>
        <button className={credFilter === "internship" ? "is-active" : ""} onClick={() => setCredFilter("internship")}>Internships</button>
        <button className={credFilter === "badge" ? "is-active" : ""} onClick={() => setCredFilter("badge")}>Badges</button>
      </div>

      <div data-reveal>
        <CredentialCarousel items={filtered} getProfileUrl={getProfileUrl} />
      </div>
    </section>
  );
}

// ── Current Focus Section ────────────────────────────────────────

function CurrentFocusSection() {
  return (
    <section className="focus-section wrap" id="focus">
      <SectionLabel>WHAT I&apos;M EXPLORING</SectionLabel>
      <div className="focus-header">
        <h2 data-reveal>Current <span>Focus.</span></h2>
      </div>

      <div className="focus-grid" data-reveal>
        {CURRENT_FOCUS.map((item) => (
          <div className="focus-card" key={item.title}>
            <SkillIcon name={item.icon} size={24} />
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// ── Main App ─────────────────────────────────────────────────────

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

  // Section tracking + scroll progress
  useEffect(() => {
    const sectionIds = ["top", "about", "skills", "projects", "journey", "credentials", "contact"];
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

    gsap.registerPlugin(ScrollTrigger);
    let refreshFrame = 0;

    const context = gsap.context(() => {
      // Animate section headings
      const sectionTitles = gsap.utils.toArray("section:not(.hero) h2[data-reveal]");
      const titleSet = new Set(sectionTitles);
      sectionTitles.forEach((heading) => {
        gsap.fromTo(heading,
          { autoAlpha: 0, y: 48, scale: 0.985, filter: "blur(12px)", clipPath: "inset(0 0 85% 0)" },
          {
            autoAlpha: 1, y: 0, scale: 1, filter: "blur(0px)", clipPath: "inset(0 0 0% 0)",
            duration: gsapDuration.heading, ease: gsapEase.editorial,
            scrollTrigger: { trigger: heading, start: "top 82%", toggleActions: "play none none reverse", fastScrollEnd: true },
          },
        );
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
    }, root);

    return () => { cancelAnimationFrame(refreshFrame); context.revert(); };
  }, []);

  return (
    <main ref={mainRef}>
      {introActive && <IntroSequence onComplete={finishIntro} />}

      <Navigation activeSection={activeSection} scrolled={scrolled} />
      <HeroSection introDone={!introActive} />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <JourneySection />
      <CredentialsSection />
      <CurrentFocusSection />
      <ContactSection />
      <FooterSection />
    </main>
  );
}

import React from "react";
import {
  Github,
  Linkedin,
  Mail,
  ArrowUp,
  ArrowUpRight,
  Heart,
} from "lucide-react";
import { IDENTITY, SOCIAL_LINKS, NAV_ITEMS } from "./portfolioData";

/* ── Design tokens ─────────────────────────────────────────────── */
const palette = {
  bg: "var(--bg-primary)",
  surface: "var(--surface)",
  surfaceElevated: "var(--surface-elevated)",
  primary: "var(--accent)",
  secondary: "var(--accent)",
  highlight: "var(--text-primary)",
  textPrimary: "var(--text-primary)",
  textSecondary: "var(--text-secondary)",
  textMuted: "var(--text-muted)",
  border: "var(--border)",
};

const font = {
  heading: "var(--font-display)",
  body: "var(--font-body)",
  mono: "var(--font-mono)",
};

/* ── Social config ─────────────────────────────────────────────── */
const socials = [
  { label: "GitHub", href: SOCIAL_LINKS.github, Icon: Github },
  { label: "LinkedIn", href: SOCIAL_LINKS.linkedin, Icon: Linkedin },
  { label: "Email", href: `mailto:${SOCIAL_LINKS.email}`, Icon: Mail },
];

/* ── Helpers ────────────────────────────────────────────────────── */
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ── Component ──────────────────────────────────────────────────── */
export default function FooterSection() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="footer-section"
      style={{
        background: palette.bg,
        borderTop: `1px solid ${palette.border}`,
        padding: "60px 0 0",
        position: "relative",
      }}
      role="contentinfo"
      data-reveal
    >
      <div
        className="footer-container"
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "0 24px",
        }}
      >
        {/* ── Top row: brand + nav + socials ──────────────────── */}
        <div
          className="footer-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 40,
            paddingBottom: 44,
            borderBottom: `1px solid ${palette.border}`,
          }}
          data-reveal
        >
          {/* Brand column */}
          <div className="footer-brand">
            <a
              href="#top"
              className="footer-monogram"
              aria-label="Back to top"
              style={{
                fontFamily: font.heading,
                fontSize: "1.5rem",
                fontWeight: 700,
                color: palette.textPrimary,
                textDecoration: "none",
                letterSpacing: "-0.02em",
              }}
            >
              HJ
              <span style={{ color: palette.primary }}>.</span>
            </a>
            <p
              className="footer-tagline"
              style={{
                fontFamily: font.body,
                fontSize: "0.9rem",
                color: palette.textSecondary,
                lineHeight: 1.6,
                marginTop: 12,
                marginBottom: 0,
                maxWidth: 260,
              }}
            >
              {IDENTITY.tagline}
            </p>
          </div>

          {/* Navigation column */}
          <div className="footer-nav-col">
            <span
              className="footer-col-title"
              style={{
                display: "block",
                fontFamily: font.mono,
                fontSize: "0.72rem",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: palette.textMuted,
                marginBottom: 18,
              }}
            >
              Navigation
            </span>
            <nav aria-label="Footer navigation">
              <ul
                className="footer-nav-list"
                style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 10 }}
              >
                {NAV_ITEMS.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="footer-nav-link"
                      style={{
                        fontFamily: font.body,
                        fontSize: "0.88rem",
                        color: palette.textSecondary,
                        textDecoration: "none",
                        transition: "color 0.2s",
                      }}
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Connect column */}
          <div className="footer-connect-col">
            <span
              className="footer-col-title"
              style={{
                display: "block",
                fontFamily: font.mono,
                fontSize: "0.72rem",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: palette.textMuted,
                marginBottom: 18,
              }}
            >
              Connect
            </span>

            {/* Social icons */}
            <div className="footer-socials" style={{ display: "flex", gap: 10, marginBottom: 20 }}>
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="footer-social-link"
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: 10,
                    background: palette.surfaceElevated,
                    border: `1px solid ${palette.border}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: palette.textSecondary,
                    textDecoration: "none",
                    transition: "color 0.2s, border-color 0.2s, background 0.2s",
                  }}
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>

            {/* Resume download */}
            <a
              href={IDENTITY.resumeUrl}
              className="footer-resume-link"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download résumé"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "10px 18px",
                background: "transparent",
                border: `1px solid ${palette.border}`,
                borderRadius: 8,
                fontFamily: font.body,
                fontSize: "0.84rem",
                fontWeight: 500,
                color: palette.textSecondary,
                textDecoration: "none",
                transition: "color 0.2s, border-color 0.2s",
              }}
            >
              Download Résumé
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        {/* ── Bottom bar ─────────────────────────────────────── */}
        <div
          className="footer-bottom"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "22px 0",
          }}
          data-reveal
        >
          <p
            className="footer-copyright"
            style={{
              fontFamily: font.body,
              fontSize: "0.8rem",
              color: palette.textMuted,
              margin: 0,
              display: "flex",
              alignItems: "center",
              gap: 4,
              flexWrap: "wrap",
            }}
          >
            © {year} {IDENTITY.name}. Crafted with
            <Heart
              size={13}
              color={palette.primary}
              fill={palette.primary}
              style={{ margin: "0 2px" }}
              aria-hidden="true"
            />
            and lots of coffee.
          </p>

          {/* Back-to-top button */}
          <button
            type="button"
            onClick={scrollToTop}
            className="footer-back-to-top"
            aria-label="Scroll back to top"
            style={{
              width: 40,
              height: 40,
              borderRadius: 10,
              background: palette.surfaceElevated,
              border: `1px solid ${palette.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: palette.textSecondary,
              cursor: "pointer",
              transition: "color 0.2s, border-color 0.2s, transform 0.2s",
            }}
          >
            <ArrowUp size={18} />
          </button>
        </div>
      </div>

      {/* ── Hover styles ─────────────────────────────────────── */}
      <style>{`
        .footer-nav-link:hover {
          color: ${palette.textPrimary} !important;
        }
        .footer-social-link:hover {
          color: ${palette.primary} !important;
          border-color: var(--accent) !important;
          background: transparent !important;
        }
        .footer-resume-link:hover {
          color: ${palette.primary} !important;
          border-color: var(--accent) !important;
        }
        .footer-back-to-top:hover {
          color: ${palette.primary} !important;
          border-color: var(--accent) !important;
          transform: translateY(-2px);
        }
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
        }
      `}</style>
    </footer>
  );
}

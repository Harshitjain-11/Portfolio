import React, { useState, useRef } from "react";
import {
  Mail,
  Github,
  Linkedin,
  Send,
  CheckCircle,
  AlertCircle,
  ArrowUpRight,
  Loader,
} from "lucide-react";
import { IDENTITY, SOCIAL_LINKS } from "./portfolioData";

/* ── Inline styles (dark-theme design tokens) ──────────────────── */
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
  success: "var(--success)",
  error: "var(--error)",
};

const font = {
  heading: "var(--font-display)",
  body: "var(--font-body)",
  mono: "var(--font-mono)",
};

/* ── Helpers ────────────────────────────────────────────────────── */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

const socialItems = [
  {
    label: "GitHub",
    href: SOCIAL_LINKS.github,
    Icon: Github,
  },
  {
    label: "LinkedIn",
    href: SOCIAL_LINKS.linkedin,
    Icon: Linkedin,
  },
  {
    label: "Email",
    href: `mailto:${SOCIAL_LINKS.email}`,
    Icon: Mail,
  },
];

/* ── Component ──────────────────────────────────────────────────── */
export default function ContactSection() {
  const formRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error

  /* ── Validation ───────────────────────────────────────────────── */
  function validate() {
    const next = {};
    if (!formData.name.trim()) next.name = "Name is required.";
    if (!formData.email.trim()) {
      next.email = "Email is required.";
    } else if (!isValidEmail(formData.email)) {
      next.email = "Please enter a valid email address.";
    }
    if (!formData.subject.trim()) next.subject = "Subject is required.";
    if (!formData.message.trim()) next.message = "Message is required.";
    return next;
  }

  /* ── Handlers ─────────────────────────────────────────────────── */
  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors);
      window.dispatchEvent(new CustomEvent("bit:mood", { detail: { mood: "confused" } }));
      return;
    }
    setErrors({});
    setStatus("submitting");

    // Simulate a short delay then show the "not configured" message
    setTimeout(() => {
      setStatus("error");
      window.dispatchEvent(new CustomEvent("bit:mood", { detail: { mood: "confused" } }));
    }, 1200);
  }

  function handleReset() {
    setFormData({ name: "", email: "", subject: "", message: "" });
    setErrors({});
    setStatus("idle");
  }

  /* ── Shared field styles ──────────────────────────────────────── */
  const inputBase = {
    width: "100%",
    padding: "14px 16px",
    background: palette.surfaceElevated,
    border: `1px solid ${palette.border}`,
    borderRadius: 10,
    color: palette.textPrimary,
    fontFamily: font.body,
    fontSize: "0.95rem",
    outline: "none",
    transition: "border-color 0.25s, box-shadow 0.25s",
    boxSizing: "border-box",
  };

  const inputFocus = {
    borderColor: palette.primary,
    boxShadow: "0 0 0 3px color-mix(in srgb, var(--accent) 22%, transparent)",
  };

  function fieldStyle(name) {
    return {
      ...inputBase,
      ...(errors[name] ? { borderColor: palette.error } : {}),
    };
  }

  /* ── Render ───────────────────────────────────────────────────── */
  return (
    <section
      id="contact"
      className="contact-section"
      style={{
        padding: "100px 0 60px",
        background: palette.bg,
        position: "relative",
        overflow: "hidden",
      }}
      aria-labelledby="contact-heading"
      data-reveal
    >
      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          top: "-30%",
          left: "50%",
          width: 700,
          height: 700,
          transform: "translateX(-50%)",
          background: "transparent",
          pointerEvents: "none",
        }}
      />

      <div
        className="contact-container"
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "0 24px",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* ── Heading ──────────────────────────────────────────── */}
        <header
          className="contact-header"
          style={{ textAlign: "center", marginBottom: 56 }}
          data-reveal
        >
          <span
            className="contact-label"
            style={{
              display: "inline-block",
              fontFamily: font.mono,
              fontSize: "0.75rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: palette.secondary,
              marginBottom: 14,
            }}
          >
            Get In Touch
          </span>
          <h2
            id="contact-heading"
            className="contact-heading"
            style={{
              fontFamily: font.heading,
              fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
              fontWeight: 700,
              color: palette.textPrimary,
              lineHeight: 1.2,
              margin: 0,
            }}
          >
            Have an Interesting Idea?{" "}
            <span style={{ color: palette.primary }}>Let&apos;s Build Something.</span>
          </h2>
          <p
            style={{
              fontFamily: font.body,
              fontSize: "1.05rem",
              color: palette.textSecondary,
              maxWidth: 580,
              margin: "16px auto 0",
              lineHeight: 1.7,
            }}
          >
            I&apos;m always interested in meaningful engineering challenges,
            collaborative projects, and exciting opportunities.
          </p>
        </header>

        {/* ── Grid: form + info ──────────────────────────────── */}
        <div
          className="contact-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 40,
            alignItems: "start",
          }}
          data-reveal
        >
          {/* ── Contact Form ─────────────────────────────────── */}
          <form
            ref={formRef}
            className="contact-form"
            onSubmit={handleSubmit}
            noValidate
            style={{
              background: palette.surface,
              border: `1px solid ${palette.border}`,
              borderRadius: 16,
              padding: "36px 32px",
              display: "flex",
              flexDirection: "column",
              gap: 20,
            }}
          >
            {/* Name */}
            <div className="contact-field">
              <label
                htmlFor="contact-name"
                style={{
                  display: "block",
                  fontFamily: font.body,
                  fontSize: "0.85rem",
                  fontWeight: 500,
                  color: palette.textSecondary,
                  marginBottom: 6,
                }}
              >
                Name <span style={{ color: palette.error }}>*</span>
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
                required
                aria-required="true"
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "err-name" : undefined}
                style={fieldStyle("name")}
                onFocus={(e) => Object.assign(e.target.style, inputFocus)}
                onBlur={(e) => {
                  e.target.style.borderColor = errors.name
                    ? palette.error
                    : palette.border;
                  e.target.style.boxShadow = "none";
                }}
              />
              {errors.name && (
                <span
                  id="err-name"
                  role="alert"
                  style={{
                    fontSize: "0.78rem",
                    color: palette.error,
                    marginTop: 4,
                    display: "block",
                    fontFamily: font.body,
                  }}
                >
                  {errors.name}
                </span>
              )}
            </div>

            {/* Email */}
            <div className="contact-field">
              <label
                htmlFor="contact-email"
                style={{
                  display: "block",
                  fontFamily: font.body,
                  fontSize: "0.85rem",
                  fontWeight: 500,
                  color: palette.textSecondary,
                  marginBottom: 6,
                }}
              >
                Email <span style={{ color: palette.error }}>*</span>
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
                aria-required="true"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "err-email" : undefined}
                style={fieldStyle("email")}
                onFocus={(e) => Object.assign(e.target.style, inputFocus)}
                onBlur={(e) => {
                  e.target.style.borderColor = errors.email
                    ? palette.error
                    : palette.border;
                  e.target.style.boxShadow = "none";
                }}
              />
              {errors.email && (
                <span
                  id="err-email"
                  role="alert"
                  style={{
                    fontSize: "0.78rem",
                    color: palette.error,
                    marginTop: 4,
                    display: "block",
                    fontFamily: font.body,
                  }}
                >
                  {errors.email}
                </span>
              )}
            </div>

            {/* Subject */}
            <div className="contact-field">
              <label
                htmlFor="contact-subject"
                style={{
                  display: "block",
                  fontFamily: font.body,
                  fontSize: "0.85rem",
                  fontWeight: 500,
                  color: palette.textSecondary,
                  marginBottom: 6,
                }}
              >
                Subject <span style={{ color: palette.error }}>*</span>
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="What's this about?"
                value={formData.subject}
                onChange={handleChange}
                required
                aria-required="true"
                aria-invalid={!!errors.subject}
                aria-describedby={errors.subject ? "err-subject" : undefined}
                style={fieldStyle("subject")}
                onFocus={(e) => Object.assign(e.target.style, inputFocus)}
                onBlur={(e) => {
                  e.target.style.borderColor = errors.subject
                    ? palette.error
                    : palette.border;
                  e.target.style.boxShadow = "none";
                }}
              />
              {errors.subject && (
                <span
                  id="err-subject"
                  role="alert"
                  style={{
                    fontSize: "0.78rem",
                    color: palette.error,
                    marginTop: 4,
                    display: "block",
                    fontFamily: font.body,
                  }}
                >
                  {errors.subject}
                </span>
              )}
            </div>

            {/* Message */}
            <div className="contact-field">
              <label
                htmlFor="contact-message"
                style={{
                  display: "block",
                  fontFamily: font.body,
                  fontSize: "0.85rem",
                  fontWeight: 500,
                  color: palette.textSecondary,
                  marginBottom: 6,
                }}
              >
                Message <span style={{ color: palette.error }}>*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                placeholder="Tell me about your idea…"
                value={formData.message}
                onChange={handleChange}
                required
                aria-required="true"
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "err-message" : undefined}
                style={{ ...fieldStyle("message"), resize: "vertical", minHeight: 120 }}
                onFocus={(e) => Object.assign(e.target.style, inputFocus)}
                onBlur={(e) => {
                  e.target.style.borderColor = errors.message
                    ? palette.error
                    : palette.border;
                  e.target.style.boxShadow = "none";
                }}
              />
              {errors.message && (
                <span
                  id="err-message"
                  role="alert"
                  style={{
                    fontSize: "0.78rem",
                    color: palette.error,
                    marginTop: 4,
                    display: "block",
                    fontFamily: font.body,
                  }}
                >
                  {errors.message}
                </span>
              )}
            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={status === "submitting"}
              className="contact-submit"
              aria-label="Send message"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                padding: "14px 28px",
                background: "var(--accent)",
                color: "var(--accent-ink)",
                fontFamily: font.heading,
                fontWeight: 600,
                fontSize: "0.95rem",
                border: "none",
                borderRadius: 10,
                cursor: status === "submitting" ? "wait" : "pointer",
                opacity: status === "submitting" ? 0.75 : 1,
                transition: "opacity 0.2s, transform 0.2s",
                marginTop: 4,
              }}
            >
              {status === "submitting" ? (
                <>
                  <Loader size={18} style={{ animation: "spin 1s linear infinite" }} />
                  Sending…
                </>
              ) : (
                <>
                  <Send size={18} />
                  Send Message
                </>
              )}
            </button>

            {/* ── Status banners ───────────────────────────────── */}
            {status === "success" && (
              <div
                role="status"
                className="contact-status contact-status--success"
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 10,
                  padding: "14px 16px",
                  borderRadius: 10,
                  background: "color-mix(in srgb, var(--success) 8%, transparent)",
                  border: "1px solid color-mix(in srgb, var(--success) 22%, transparent)",
                }}
              >
                <CheckCircle size={20} color={palette.success} style={{ flexShrink: 0, marginTop: 2 }} />
                <span
                  style={{
                    fontFamily: font.body,
                    fontSize: "0.88rem",
                    color: palette.success,
                    lineHeight: 1.5,
                  }}
                >
                  Message sent successfully! I&apos;ll get back to you soon.
                </span>
              </div>
            )}

            {status === "error" && (
              <div
                role="alert"
                className="contact-status contact-status--error"
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 10,
                  padding: "14px 16px",
                  borderRadius: 10,
                  background: "color-mix(in srgb, var(--error) 8%, transparent)",
                  border: "1px solid color-mix(in srgb, var(--error) 22%, transparent)",
                }}
              >
                <AlertCircle size={20} color={palette.error} style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <span
                    style={{
                      fontFamily: font.body,
                      fontSize: "0.88rem",
                      color: palette.error,
                      lineHeight: 1.5,
                      display: "block",
                    }}
                  >
                    Form submission is not configured yet. Please reach out via
                    email directly.
                  </span>
                  <a
                    href={`mailto:${IDENTITY.email}`}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 4,
                      marginTop: 8,
                      fontFamily: font.body,
                      fontSize: "0.84rem",
                      fontWeight: 500,
                      color: palette.primary,
                      textDecoration: "none",
                    }}
                  >
                    <Mail size={14} />
                    {IDENTITY.email}
                    <ArrowUpRight size={12} />
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    style={{
                      display: "block",
                      marginTop: 10,
                      padding: "6px 14px",
                      background: "transparent",
                      border: `1px solid ${palette.border}`,
                      borderRadius: 6,
                      color: palette.textSecondary,
                      fontFamily: font.body,
                      fontSize: "0.8rem",
                      cursor: "pointer",
                    }}
                  >
                    Reset form
                  </button>
                </div>
              </div>
            )}
          </form>

          {/* ── Contact Info Panel ────────────────────────────── */}
          <aside
            className="contact-info"
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 28,
            }}
            data-reveal
          >
            {/* Availability */}
            <div
              className="contact-availability"
              style={{
                background: palette.surface,
                border: `1px solid ${palette.border}`,
                borderRadius: 16,
                padding: "28px 28px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                <span
                  aria-hidden="true"
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    background: palette.success,
                    boxShadow: "none",
                    display: "inline-block",
                    animation: "pulse-dot 2s ease-in-out infinite",
                  }}
                />
                <span
                  style={{
                    fontFamily: font.heading,
                    fontSize: "0.95rem",
                    fontWeight: 600,
                    color: palette.textPrimary,
                  }}
                >
                  {IDENTITY.availability}
                </span>
              </div>
              <p
                style={{
                  fontFamily: font.body,
                  fontSize: "0.88rem",
                  color: palette.textSecondary,
                  lineHeight: 1.65,
                  margin: 0,
                }}
              >
                I&apos;m currently open to internships, collaborative projects, and
                freelance opportunities. Let&apos;s discuss how I can contribute.
              </p>
            </div>

            {/* Direct email card */}
            <a
              href={`mailto:${IDENTITY.email}`}
              className="contact-email-card"
              aria-label={`Send email to ${IDENTITY.email}`}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "22px 24px",
                background: palette.surface,
                border: `1px solid ${palette.border}`,
                borderRadius: 16,
                textDecoration: "none",
                transition: "border-color 0.25s, transform 0.2s",
              }}
            >
              <span
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 12,
                  background: "color-mix(in srgb, var(--accent) 10%, var(--surface))",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Mail size={22} color={palette.primary} />
              </span>
              <div>
                <span
                  style={{
                    display: "block",
                    fontFamily: font.body,
                    fontSize: "0.78rem",
                    color: palette.textMuted,
                    marginBottom: 2,
                  }}
                >
                  Prefer email?
                </span>
                <span
                  style={{
                    fontFamily: font.body,
                    fontSize: "0.95rem",
                    fontWeight: 500,
                    color: palette.textPrimary,
                  }}
                >
                  {IDENTITY.email}
                </span>
              </div>
              <ArrowUpRight
                size={18}
                color={palette.textMuted}
                style={{ marginLeft: "auto" }}
              />
            </a>

            {/* Social links */}
            <div
              className="contact-socials"
              style={{
                background: palette.surface,
                border: `1px solid ${palette.border}`,
                borderRadius: 16,
                padding: "24px 28px",
              }}
            >
              <span
                style={{
                  display: "block",
                  fontFamily: font.mono,
                  fontSize: "0.72rem",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: palette.textMuted,
                  marginBottom: 16,
                }}
              >
                Connect
              </span>
              <div style={{ display: "flex", gap: 12 }}>
                {socialItems.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="contact-social-link"
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 12,
                      background: palette.surfaceElevated,
                      border: `1px solid ${palette.border}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: palette.textSecondary,
                      transition: "color 0.2s, border-color 0.2s, background 0.2s",
                      textDecoration: "none",
                    }}
                  >
                    <Icon size={20} />
                  </a>
                ))}
              </div>
            </div>

            {/* Location */}
            <div
              className="contact-location"
              style={{
                padding: "18px 24px",
                background: palette.surface,
                border: `1px solid ${palette.border}`,
                borderRadius: 16,
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <span style={{ fontSize: "1.15rem" }} aria-hidden="true">
                📍
              </span>
              <span
                style={{
                  fontFamily: font.body,
                  fontSize: "0.88rem",
                  color: palette.textSecondary,
                }}
              >
                {IDENTITY.location}
              </span>
            </div>
          </aside>
        </div>
      </div>

      {/* ── Keyframe for spinner + pulse ─────────────────────────── */}
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes pulse-dot {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        .contact-social-link:hover {
          color: ${palette.primary} !important;
          border-color: var(--accent) !important;
          background: transparent !important;
        }
        .contact-submit:hover:not(:disabled) {
          transform: translateY(-1px);
        }
        .contact-email-card:hover {
          border-color: var(--accent) !important;
          transform: translateY(-2px);
        }
        @media (max-width: 768px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}

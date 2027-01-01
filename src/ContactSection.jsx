import { useState } from "react";
import { ArrowUpRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { IDENTITY, SOCIAL_LINKS } from "./portfolioData.js";
import SectionMark from "./SectionMark.jsx";

const EMPTY = { name: "", email: "", subject: "", message: "" };

export default function ContactSection() {
  const [fields, setFields] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");

  const update = (event) => {
    const { name, value } = event.target;
    setFields((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  };

  const submit = (event) => {
    event.preventDefault();
    const next = {};
    Object.entries(fields).forEach(([key, value]) => { if (!value.trim()) next[key] = "This field is required."; });
    if (fields.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) next.email = "Enter a valid email address.";
    setErrors(next);
    if (Object.keys(next).length) {
      setStatus("Please check the highlighted fields.");
      window.dispatchEvent(new CustomEvent("bit:mood", { detail: { mood: "confused", tip: "Check the highlighted fields." } }));
      return;
    }
    const body = ["Name: " + fields.name, "Email: " + fields.email, "", fields.message].join("\n");
    const href = "mailto:" + IDENTITY.email + "?subject=" + encodeURIComponent(fields.subject) + "&body=" + encodeURIComponent(body);
    setStatus("Your email app will open with the message ready to send.");
    window.dispatchEvent(new CustomEvent("bit:mood", { detail: { mood: "celebrate", bounce: true, tip: "Email draft ready!" } }));
    window.location.href = href;
  };

  return (
    <section className="contact-section wrap" id="contact" aria-labelledby="contact-heading">
      <div className="contact-heading-block"><p className="section-label">CONTACT <SectionMark type="contact" /></p><h2 id="contact-heading" data-reveal>Have a problem to solve?</h2><p>Tell me what you are building. I aim to reply within two working days.</p></div>
      <div className="contact-layout">
        <form className="contact-form" onSubmit={submit} noValidate>
          { [["name", "Name", "text"], ["email", "Email", "email"], ["subject", "Subject", "text"]].map(([name, label, type]) => (
            <div className="contact-field" key={name}><label htmlFor={"contact-" + name}>{label}</label><input id={"contact-" + name} name={name} type={type} value={fields[name]} onChange={update} aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? "error-" + name : undefined} />{errors[name] && <small id={"error-" + name} role="alert">{errors[name]}</small>}</div>
          )) }
          <div className="contact-field"><label htmlFor="contact-message">What do you need?</label><textarea id="contact-message" name="message" rows="5" value={fields.message} onChange={update} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "error-message" : undefined} />{errors.message && <small id="error-message" role="alert">{errors.message}</small>}</div>
          <button className="btn-primary contact-submit" type="submit">Prepare email <ArrowUpRight size={16} /></button>
          {status && <p className="contact-form-status" role="status">{status}</p>}
        </form>
        <aside className="contact-aside" aria-label="Other contact options">
          <a href={"mailto:" + SOCIAL_LINKS.email}><Mail size={18} /><span><small>Email</small>{SOCIAL_LINKS.email}</span><ArrowUpRight size={15} /></a>
          <a href={SOCIAL_LINKS.github} target="_blank" rel="noreferrer"><Github size={18} /><span><small>GitHub</small>Harshitjain-11</span><ArrowUpRight size={15} /></a>
          <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /><span><small>LinkedIn</small>Harshit Jain</span><ArrowUpRight size={15} /></a>
          <a href={IDENTITY.resumeUrl} download><Download size={18} /><span><small>Resume</small>Download PDF</span><ArrowUpRight size={15} /></a>
        </aside>
      </div>
    </section>
  );
}

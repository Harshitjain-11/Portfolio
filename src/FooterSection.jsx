import { ArrowUp, ArrowUpRight, Github, Linkedin, Mail, RotateCcw } from "lucide-react";
import { IDENTITY, NAV_ITEMS, SOCIAL_LINKS } from "./portfolioData.js";

const links = [
  { label: "GitHub", href: SOCIAL_LINKS.github, Icon: Github },
  { label: "LinkedIn", href: SOCIAL_LINKS.linkedin, Icon: Linkedin },
  { label: "Email", href: "mailto:" + SOCIAL_LINKS.email, Icon: Mail },
];

export default function FooterSection({ onReplay }) {
  return (
    <footer className="site-footer">
      <div className="footer-inner wrap">
        <div className="footer-brand"><a className="wordmark" href="#top" aria-label="Harshit Jain, back to top">HJ<span>.</span></a><p>{IDENTITY.tagline}</p></div>
        <nav aria-label="Footer navigation">{NAV_ITEMS.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
        <div className="footer-links">{links.map(({ label, href, Icon }) => <a key={label} href={href} aria-label={label} target={label === "Email" ? undefined : "_blank"} rel={label === "Email" ? undefined : "noreferrer"}><Icon size={17} /><span>{label}</span><ArrowUpRight size={13} /></a>)}</div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Harshit Jain · Gwalior, India</span>
          <button type="button" className="intro-replay" onClick={onReplay}><RotateCcw size={14} /> Replay intro</button>
          <a href="#top">Back to top <ArrowUp size={14} /></a>
        </div>
      </div>
    </footer>
  );
}

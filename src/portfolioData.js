// ── portfolioData.js ──────────────────────────────────────────────
// Single source of truth for all portfolio content.
// Edit this file to update projects, credentials, skills and links.
// ──────────────────────────────────────────────────────────────────

export const IDENTITY = {
  name: "Harshit Jain",
  monogram: "HJ",
  tagline: "AI products, carefully engineered.",
  heroDescription: "I build practical AI features and the full-stack products around them — from conversational systems to working web apps.",
  email: "harshitjainp887@gmail.com",
  location: "Gwalior, India",
  availability: "Open to full-time roles & freelance",
  resumeUrl: "/resume.pdf", // TODO: add the current resume PDF at this path.
};

export const SOCIAL_LINKS = {
  github: "https://github.com/Harshitjain-11",
  linkedin: "https://www.linkedin.com/in/harshit-jain-7561a1347/",
  email: "harshitjainp887@gmail.com",
};

export const NAV_ITEMS = [
  { label: "Home", href: "#top" },
  { label: "Work", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Stack", href: "#stack" },
  { label: "About", href: "#about" },
  { label: "Credentials", href: "#credentials" },
  { label: "Contact", href: "#contact" },
];

export const PROJECTS = [
  {
    id: "dineaus", number: "01", name: "DINEaus", subtitle: "Ordering, table booking, and AI chat in one restaurant product",
    category: "FULL-STACK / AI",
    problem: "Restaurant customers move between separate flows for ordering, table reservations, and questions about the menu.",
    built: "A full-stack restaurant ordering and table-booking experience with an AI chatbot for customer questions.",
    stack: ["Node.js", "Express", "MySQL", "Socket.IO", "Flask", "scikit-learn", "spaCy"],
    outcome: "TODO — add a verified outcome or metric.", live: "TODO", repo: "TODO",
  },
  {
    id: "campusassist", number: "02", name: "CampusAssist", subtitle: "NLP enquiry assistant deployed on Railway",
    category: "NLP / DEPLOYED",
    problem: "Students need answers to common institutional questions without waiting for a staff response.",
    built: "An NLP college-enquiry chatbot using a hybrid intent-classification pipeline and a structured knowledge base; deployed on Railway.",
    stack: ["Python", "Flask", "NLTK", "scikit-learn", "TF-IDF", "SQLite", "Railway"],
    outcome: "Deployed on Railway. TODO — add verified usage or quality metrics.", live: "TODO", repo: "TODO",
  },
  {
    id: "nova-ai", number: "03", name: "Nova AI", subtitle: "Real-time conversational AI companion with particle visualization",
    category: "CONVERSATIONAL AI",
    problem: "TODO — add the user problem this companion addresses.",
    built: "A real-time conversational AI companion with a 3D particle visualization.",
    stack: ["TODO — confirm the project stack"],
    outcome: "TODO — add a verified outcome or metric.", live: "TODO", repo: "TODO",
  },
  {
    id: "face-vision", number: "04", name: "Face detection & recognition", subtitle: "Flask and OpenCV webcam application",
    category: "COMPUTER VISION",
    problem: "A browser-facing recognition workflow needs to handle live camera frames and enrolled identities.",
    built: "A Flask app using OpenCV for face detection and LBPH recognition, with enrollment and live webcam video.",
    stack: ["Python", "Flask", "OpenCV", "Haar Cascades", "LBPH", "NumPy"],
    outcome: "TODO — add a verified outcome or metric.", live: "TODO", repo: "TODO",
  },
];

export const CREDENTIALS = {
  certifications: [
    { title: "Oracle Certified AI Foundations Associate", issuer: "Oracle University", date: "Dec 2025" },
    { title: "Workflow Analyzer in Studio (v2024.10)", issuer: "UiPath", date: "Feb 2026" },
  ],
  badges: [
    { title: "Salesforce Agentblazer Champion 2026", issuer: "Salesforce", date: "2026" },
    { title: "Student Automation Developer Associate", issuer: "UiPath Academic Alliance", date: "2026" },
  ],
  profiles: [
    { platform: "Credly", url: "https://www.credly.com/users/harshit-jain.e4f4d44f" },
    { platform: "Google Skills", url: "https://www.skills.google/public_profiles/c3f52d19-cd90-4b88-afe7-a5c51c832c07" },
    { platform: "Salesforce Trailblazer", url: "https://www.salesforce.com/trailblazer/axfmwjrwqq65w32p4s" },
  ],
};

// ── Skills (evidence-based, categorized per spec) ────────────────
export const SKILLS = {
  programming: {
    title: "Programming",
    items: ["Python", "JavaScript", "C++", "SQL", "Java"],
    color: "var(--accent)",
  },
  aiml: {
    title: "AI & Machine Learning",
    items: ["Machine Learning", "Deep Learning", "NLP", "Computer Vision", "OpenCV", "scikit-learn", "NLTK", "spaCy"],
    color: "var(--accent)",
  },
  web: {
    title: "Web Development",
    items: ["HTML", "CSS", "JavaScript", "React", "Node.js", "Express.js", "Flask", "EJS"],
    color: "var(--text-primary)",
  },
  databases: {
    title: "Databases",
    items: ["MySQL", "SQLite", "MongoDB"],
    color: "var(--accent)",
  },
  tools: {
    title: "Tools & Platforms",
    items: ["Git", "GitHub", "VS Code", "Docker", "Vercel", "Railway"],
    color: "var(--accent)",
  },
  aiEngineering: {
    title: "AI Engineering",
    items: ["LLM APIs", "Prompt Engineering", "Groq / Llama", "Intent Classification", "Entity Extraction"],
    color: "var(--accent)",
  },
};

// ── Journey Timeline ─────────────────────────────────────────────

// ── portfolioData.js ──────────────────────────────────────────────
// Single source of truth for all portfolio content.
// Edit this file to update projects, credentials, skills and links.
// ──────────────────────────────────────────────────────────────────

const BASE_URL = import.meta.env.BASE_URL || "/";

export function assetUrl(path) {
  if (!path || /^(?:https?:|data:|blob:)/i.test(path)) return path;
  return `${BASE_URL}${path.replace(/^\/+/, "")}`;
}

export const IDENTITY = {
  name: "Harshit Jain",
  monogram: "HJ",
  tagline: "AI products, carefully engineered.",
  heroDescription: "I built DINEaus for restaurant orders, CampusAssist for admissions and FaceVault for face recognition.",
  email: "harshitjainp887@gmail.com",
  location: "Gwalior, India",
  availability: "Open to full-time roles & freelance",
  resumeUrl: assetUrl("/resume.pdf"),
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
    id: "dineaus", number: "01", name: "DINEaus", subtitle: "Restaurant ordering, reservations and live delivery tracking",
    category: "FULL-STACK / AI",
    problem: "Customers, restaurants and delivery partners need to share order status while keeping each role’s workflow clear and secure.",
    built: "I connected customer, restaurant, delivery and platform admin panels with Express, MySQL and Socket.IO. DineBot uses a Flask service for menu questions, cart actions and reservations.",
    highlights: ["Session-verified Socket.IO rooms deliver order and location updates.", "Checkout rechecks prices and availability and clears the cart in a MySQL transaction.", "DineBot routes requests through conversation rules and a TF-IDF classifier."],
    architecture: ["Browser panels", "Express / Socket.IO", "MySQL + Flask"],
    images: [
      { src: assetUrl("/projects/dineaus-discovery.webp"), alt: "DINEaus restaurant discovery and cuisine filters" },
      { src: assetUrl("/projects/dineaus-admin.webp"), alt: "Restaurant dashboard with order and booking tabs" },
      { src: assetUrl("/projects/dineaus-dinebot.webp"), alt: "DineBot assistant inside the ordering interface" },
    ],
    stack: ["Node.js", "Express", "MySQL", "Socket.IO", "Flask", "scikit-learn", "spaCy"],
    demo: { mp4: assetUrl("/demos/dineaus.mp4"), poster: assetUrl("/demos/dineaus.webp") },
    outcome: "Customers can order, book a table or ask DineBot for help. The delivery walkthrough uses simulated GPS to show location updates.", live: null, repo: "https://github.com/Harshitjain-11/DINEaus",
  },
  {
    id: "campusassist", number: "02", name: "CampusAssist", subtitle: "NLP chatbot for admissions and campus visits",
    category: "CONVERSATIONAL AI",
    problem: "Prospective students need consistent answers about courses, fees and visits without waiting for a staff response.",
    built: "I built a Flask enquiry assistant that combines exact matches, keyword boosts and TF-IDF similarity with a structured knowledge base. It keeps conversation context and collects visit details step by step.",
    highlights: ["Entity extraction identifies courses, dates and contact details.", "A protected admin dashboard manages appointments and exports data.", "Gunicorn serves Flask, and SQLite stores visit appointments."],
    architecture: ["Chat interface", "Flask NLP pipeline", "Knowledge base + SQLite"],
    images: [{ src: assetUrl("/projects/campusassist-workspace.webp"), alt: "CampusAssist chatbot demonstration" }],
    stack: ["Python", "Flask", "NLTK", "scikit-learn", "TF-IDF", "SQLite", "Railway"],
    demo: { previewStart: 5.5, webm: assetUrl("/demos/campusassist.webm"), mp4: assetUrl("/demos/campusassist.mp4"), poster: assetUrl("/demos/campusassist.webp") },
    outcome: "A visitor can ask about fees, follow up about a course and book a campus visit in the same conversation.", live: null, repo: "https://github.com/Harshitjain-11/College-Enquiry-chatbot",
  },
  {
    id: "face-vision", number: "03", name: "FaceVault", subtitle: "Real-time face detection and recognition",
    category: "COMPUTER VISION",
    problem: "A browser-facing recognition workflow needs to handle live camera frames and enrolled identities.",
    built: "I built a Flask dashboard with an MJPEG stream, Haar Cascade detection and LBPH recognition. The enrollment pipeline crops and normalizes faces before training a local model.",
    highlights: ["CLAHE normalizes contrast before recognition.", "Background camera workers separate frame capture from inference.", "A gallery supports reviewing and removing enrolled profiles."],
    architecture: ["Camera stream", "OpenCV / Flask", "LBPH model + gallery"],
    images: [
      { src: assetUrl("/projects/facevault-recognition.jpg"), alt: "FaceVault identifying a trained profile in the camera feed" },
      { src: assetUrl("/projects/facevault-enrollment.jpg"), alt: "FaceVault automatically collecting face samples for enrollment" },
      { src: assetUrl("/projects/facevault-gallery.jpg"), alt: "FaceVault gallery showing captured frames for an enrolled profile" },
    ],
    stack: ["Python", "Flask", "OpenCV", "Haar Cascades", "LBPH", "NumPy"],
    outcome: "A user can enroll a profile, train the recognizer and test it against the camera feed without leaving the dashboard.", live: null, repo: "https://github.com/Harshitjain-11/FaceVault-Face-Recognition-System",
  },
  {
    id: "engineer-ai", number: "04", name: "Engineer.AI", subtitle: "An AI workspace for architecture, debugging and code generation",
    category: "AI ENGINEERING",
    problem: "Developers need a focused workspace for moving between architecture decisions, code generation and review.",
    built: "I connected a React workspace to Flask endpoints for architecture, debugging, review, documentation and application building through NVIDIA NIM.",
    highlights: ["Separate endpoints select prompts for each engineering task.", "The builder parses generated files for a code viewer and live preview.", "The frontend handles API errors and reports backend availability."],
    architecture: ["React workspace", "Flask agent routes", "NVIDIA NIM"],
    stack: ["React", "Vite", "Flask", "NVIDIA NIM", "Sandpack"],
    outcome: "A working local workspace with task specific agents and an interactive builder preview.",
    live: null, repo: "https://github.com/Harshitjain-11/AI-Software-Engineer",
  },
];

export const CREDENTIALS = {
  badges: [
    {
      issuer: "Kaggle × Google", title: "5-Day AI Agents: Intensive Vibe Coding Course", date: "Jul 2026",
      verify: "https://www.kaggle.com/certification/badges/harshitjainp11/108",
      certificate: assetUrl("/certs/kaggle-google-ai-agents.png"), thumb: assetUrl("/certs/thumbs/kaggle-google-ai-agents.webp"),
    },
    {
      issuer: "Salesforce", title: "Agentblazer Champion 2026", date: "Mar 2026",
      verify: "https://www.salesforce.com/trailblazer/axfmwjrwqq65w32p4s",
      certificate: assetUrl("/certs/salesforce-agentblazer-champion.png"), thumb: assetUrl("/certs/thumbs/salesforce-agentblazer-champion.webp"),
    },
    {
      issuer: "UiPath", title: "Academic Alliance Student Automation Developer Associate", date: "Mar 2026",
      verify: "https://credentials.uipath.com/ba208e4e-e3a5-4004-af7c-8526d056c9e0",
      certificate: assetUrl("/certificates/uipath-academic-alliance.png"), thumb: assetUrl("/certs/thumbs/legacy-uipath-academic-alliance.webp"),
    },
    {
      issuer: "Oracle", title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate", date: "Dec 2025",
      verify: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=37BE6731BE7D57B8BA0010B8468D502869E68A71FB1DB546F4B547CEDA3579F0",
      certificate: assetUrl("/certificates/credential-05.png"), thumb: assetUrl("/certs/thumbs/legacy-credential-05.webp"),
    },
    {
      issuer: "Oracle", title: "Oracle Data Platform 2025 Certified Foundations Associate", date: "Sep 2025",
      verify: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=C33D2AF9F614191553B255D2B06134209BD5D62680CA321DC1608692083E3D8E",
    },
  ],
  training: [
    { issuer: "ServiceNow", title: "Virtual Internship Program", date: "Apr 2026", certificate: assetUrl("/certificates/credential-02.png"), thumb: assetUrl("/certs/thumbs/legacy-credential-02.webp") },
    { issuer: "UiPath", title: "Studio / Workflow Analyzer", date: "Feb 2026", label: "Completed", certificate: assetUrl("/certs/uipath-studio-workflow-analyzer.png"), thumb: assetUrl("/certs/thumbs/uipath-studio-workflow-analyzer.webp") },
    { issuer: "Google Cloud / EduSkills", title: "Generative-AI Virtual Internship", date: "Sep 2025", certificate: assetUrl("/certificates/credential-10.png"), thumb: assetUrl("/certs/thumbs/legacy-credential-10.webp") },
    { issuer: "Google for Developers / EduSkills", title: "AI-ML Virtual Internship", date: "Apr–Jun 2025", certificate: assetUrl("/certs/google-ai-ml-virtual-internship.png"), thumb: assetUrl("/certs/thumbs/google-ai-ml-virtual-internship.webp") },
    { issuer: "OpenAI × GeeksforGeeks", title: "Build with Codex — Certificate of Completion", certificate: assetUrl("/certs/openai-geeksforgeeks-build-with-codex.png"), thumb: assetUrl("/certs/thumbs/openai-geeksforgeeks-build-with-codex.webp") },
  ],
  hackathons: [
    { name: "Adobe University Hackathon", date: "Aug 2026", participation: "Participant" },
    { name: "HackWithInfy 2026", date: "2026", participation: "Participant" },
  ],
  fullListUrl: SOCIAL_LINKS.linkedin + "details/certifications/",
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

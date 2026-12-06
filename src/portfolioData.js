// ── portfolioData.js ──────────────────────────────────────────────
// Single source of truth for all portfolio content.
// Edit this file to update projects, credentials, skills and links.
// ──────────────────────────────────────────────────────────────────

export const IDENTITY = {
  name: "Harshit Jain",
  monogram: "HJ",
  role: "AI/ML Engineer · Software Developer · Full-Stack Developer",
  shortRole: "AI/ML Engineer & Developer",
  tagline: "AI products, carefully engineered.",
  supportingHeadline: "I build AI chatbots, RAG systems, and full-stack products for people and teams.",
  shortIntro: "I build useful AI features and full-stack products, from the first user flow through deployment.",
  heroHeadline: "AI chatbots, RAG & full-stack products built to ship.",
  heroDescription: "I build practical AI features and the full-stack products around them — from conversational systems to working web apps.",
  email: "harshitjainp887@gmail.com",
  location: "Gwalior, India",
  availability: "Open to full-time roles & freelance",
  education: {
    degree: "B.Tech Computer Science & Engineering",
    specialization: "Artificial Intelligence & Machine Learning",
    university: "Institute of Technology & Management, Gwalior",
    period: "2023–2027",
  },
  resumeUrl: "/resume.pdf", // TODO: add the current resume PDF at this path.
};

export const SOCIAL_LINKS = {
  github: "https://github.com/Harshitjain-11",
  linkedin: "https://www.linkedin.com/in/harshit-jain-7561a1347/",
  email: "harshitjainp887@gmail.com",
  credly: "https://www.credly.com/users/harshit-jain.e4f4d44f",
  googleSkills: "https://www.skills.google/public_profiles/c3f52d19-cd90-4b88-afe7-a5c51c832c07",
  salesforce: "https://www.salesforce.com/trailblazer/axfmwjrwqq65w32p4s",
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
    { title: "Oracle Certified AI Foundations Associate", issuer: "Oracle University", date: "Dec 2025", type: "certification", image: "/certificates/credential-05.png" },
    { title: "Workflow Analyzer in Studio (v2024.10)", issuer: "UiPath", date: "Feb 2026", type: "course certificate", image: "/certificates/credential-01.png" },
    { title: "C++ Internship", issuer: "ITM Gwalior", date: "Nov–Dec 2023", type: "internship certificate", image: "/certificates/credential-08.png" },
    { title: "Campus Recruitment Training", issuer: "ITM Gwalior", date: "Feb 2026", type: "course certificate", image: "/certificates/credential-09.png" },
  ],
  internships: [
    { title: "ServiceNow Virtual Internship Program", issuer: "ServiceNow / AICTE SmartBridge", date: "Apr 2026", type: "internship", image: "/certificates/credential-02.png" },
    { title: "MERN Full Stack Development With Project", issuer: "AICTE EduSkills", date: "Mar 2026", type: "internship", image: "/certificates/credential-03.png" },
    { title: "SQL and Database Management Systems With Project", issuer: "AICTE EduSkills", date: "Jul 2026", type: "internship", image: "/certificates/credential-04.png" },
    { title: "Python Full Stack Developer Virtual Internship", issuer: "AICTE EduSkills", date: "Oct–Dec 2024", type: "internship", image: "/certificates/credential-06.png" },
    { title: "Networking Virtual Internship", issuer: "EduSkills / Juniper Networks", date: "Jan–Mar 2025", type: "internship", image: "/certificates/credential-07.png" },
    { title: "Generative AI Virtual Internship", issuer: "Google Cloud / EduSkills", date: "Jul–Sep 2025", type: "internship", image: "/certificates/credential-10.png" },
    { title: "Java Full Stack Developer Virtual Internship", issuer: "AICTE EduSkills", date: "Oct–Dec 2025", type: "internship", image: "/certificates/credential-11.png" },
    { title: "AI-ML Virtual Internship", issuer: "Google for Developers / EduSkills", date: "Apr–Jun 2025", type: "internship", image: "/certificates/credential-12.png" },
  ],
  badges: [
    { title: "Salesforce Agentblazer Champion 2026", issuer: "Salesforce", date: "2026", type: "badge", image: "/certificates/salesforce-agentblazer-champion.png" },
    { title: "Student Automation Developer Associate", issuer: "UiPath Academic Alliance", date: "2026", type: "badge", image: "/certificates/uipath-academic-alliance.png" },
  ],
  profiles: [
    { platform: "Credly", url: "https://www.credly.com/users/harshit-jain.e4f4d44f", description: "Digital badges & credentials" },
    { platform: "Google Skills", url: "https://www.skills.google/public_profiles/c3f52d19-cd90-4b88-afe7-a5c51c832c07", description: "Google Cloud & AI skill badges" },
    { platform: "Salesforce Trailblazer", url: "https://www.salesforce.com/trailblazer/axfmwjrwqq65w32p4s", description: "Explorer rank · Learning badges" },
  ],
};

// ── Skills (evidence-based, categorized per spec) ────────────────
export const SKILLS = {
  programming: {
    title: "Programming",
    icon: "code",
    items: ["Python", "JavaScript", "C++", "SQL", "Java"],
    color: "var(--accent)",
  },
  aiml: {
    title: "AI & Machine Learning",
    icon: "brain",
    items: ["Machine Learning", "Deep Learning", "NLP", "Computer Vision", "OpenCV", "scikit-learn", "NLTK", "spaCy"],
    color: "var(--accent)",
  },
  web: {
    title: "Web Development",
    icon: "globe",
    items: ["HTML", "CSS", "JavaScript", "React", "Node.js", "Express.js", "Flask", "EJS"],
    color: "var(--text-primary)",
  },
  databases: {
    title: "Databases",
    icon: "database",
    items: ["MySQL", "SQLite", "MongoDB"],
    color: "var(--accent)",
  },
  tools: {
    title: "Tools & Platforms",
    icon: "wrench",
    items: ["Git", "GitHub", "VS Code", "Docker", "Vercel", "Railway"],
    color: "var(--accent)",
  },
  aiEngineering: {
    title: "AI Engineering",
    icon: "sparkles",
    items: ["LLM APIs", "Prompt Engineering", "Groq / Llama", "Intent Classification", "Entity Extraction"],
    color: "var(--accent)",
  },
};

// ── Journey Timeline ─────────────────────────────────────────────
export const JOURNEY = [
  { year: "2023", title: "Started B.Tech CSE (AI & ML)", description: "Began Computer Science & Engineering at ITM Gwalior, specializing in Artificial Intelligence & Machine Learning.", type: "education" },
  { year: "2023", title: "C++ Internship — ITM Gwalior", description: "First formal programming internship, building foundations in C++ and software development.", type: "internship" },
  { year: "2024", title: "Python Full Stack Internship", description: "Virtual internship with AICTE EduSkills, building full-stack applications with Python.", type: "internship" },
  { year: "2025", title: "Built CampusAssist", description: "Developed an NLP-based college enquiry chatbot with hybrid intent classification and deployed on Railway.", type: "project" },
  { year: "2025", title: "AI-ML Virtual Internship", description: "Google for Developers / EduSkills program focused on applied machine learning.", type: "internship" },
  { year: "2025", title: "Built FaceVault", description: "Created a real-time face recognition system using classical computer vision techniques.", type: "project" },
  { year: "2025", title: "Oracle AI Foundations Certified", description: "Earned Oracle Certified AI Foundations Associate certification.", type: "certification" },
  { year: "2025", title: "Generative AI Internship", description: "Google Cloud / EduSkills program exploring generative AI technologies.", type: "internship" },
  { year: "2026", title: "Built DINEaus", description: "Developed a full-stack food ordering platform with AI chatbot microservice architecture.", type: "project" },
  { year: "2026", title: "MERN Stack Internship", description: "AICTE EduSkills program focused on MongoDB, Express, React, and Node.js.", type: "internship" },
  { year: "2026", title: "ServiceNow Internship", description: "Virtual internship through AICTE SmartBridge platform.", type: "internship" },
  { year: "2026", title: "Salesforce Agentblazer Champion", description: "Recognized as Salesforce Agentblazer Champion.", type: "badge" },
];

// ── Current Focus / What I'm Exploring ───────────────────────────
export const CURRENT_FOCUS = [
  { title: "Large Language Models", description: "Exploring LLM integration patterns, prompt engineering, and building AI-powered applications.", icon: "brain" },
  { title: "Retrieval-Augmented Generation", description: "Learning RAG architectures, vector databases, and semantic search for knowledge-grounded AI systems.", icon: "search" },
  { title: "Full-Stack Engineering", description: "Deepening skills in React, Next.js, and modern web development patterns.", icon: "layers" },
  { title: "Computer Vision", description: "Advancing from classical CV to deep learning-based detection and recognition systems.", icon: "eye" },
  { title: "Scalable Architecture", description: "Learning microservices, containerization, and cloud deployment patterns.", icon: "server" },
];

// ── Design Tokens ────────────────────────────────────────────────
export const COLORS = {
  bgPrimary: "var(--bg-primary)",
  bgSecondary: "var(--bg-secondary)",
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
};

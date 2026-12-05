// ── portfolioData.js ──────────────────────────────────────────────
// Single source of truth for all portfolio content.
// Edit this file to update projects, credentials, skills and links.
// ──────────────────────────────────────────────────────────────────

export const IDENTITY = {
  name: "Harshit Jain",
  monogram: "HJ",
  role: "AI/ML Engineer · Software Developer · Full-Stack Developer",
  shortRole: "AI/ML Engineer & Developer",
  tagline: "Engineering Intelligent Experiences.",
  supportingHeadline: "I build intelligent applications and scalable digital experiences by combining Artificial Intelligence, Machine Learning, and modern software engineering.",
  shortIntro: "I'm a Computer Science engineering student specializing in AI & ML, passionate about building practical technology solutions, intelligent systems, and meaningful digital products.",
  heroHeadline: "Building Intelligent\nSolutions for a\nSmarter Future.",
  heroDescription: "AI/ML enthusiast and software developer focused on building intelligent applications, scalable systems, and meaningful technology experiences.",
  email: "harshitjainp887@gmail.com",
  location: "Gwalior, India",
  availability: "Available for Internships & Opportunities",
  education: {
    degree: "B.Tech Computer Science & Engineering",
    specialization: "Artificial Intelligence & Machine Learning",
    university: "Institute of Technology & Management, Gwalior",
    period: "2023–2027",
  },
  resumeUrl: "#", // Replace with actual resume PDF URL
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
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#journey" },
  { label: "Credentials", href: "#credentials" },
  { label: "Contact", href: "#contact" },
];

export const PROJECTS = [
  {
    number: "01",
    name: "CampusAssist",
    subtitle: "Intelligent College Enquiry Chatbot",
    type: "APPLIED NLP · FULL-STACK",
    category: "ai",
    problem: "Prospective students need quick answers about admissions, courses, fees and campus life — but college staff can't respond 24/7.",
    solution: "Built an NLP chatbot that classifies student queries using a hybrid TF-IDF cosine-similarity + exact-match + keyword-boosting pipeline, extracts entities (dates, categories) via regex and NLTK, and responds from a structured intents knowledge base. Deployed live on Railway with Gunicorn.",
    challenge: "Designing intent classification that works across casual, Hinglish and formal queries without a large training corpus — solved with a multi-strategy scoring approach rather than a single model.",
    stack: ["Python", "Flask", "NLTK", "scikit-learn", "TF-IDF", "SQLite", "Gunicorn"],
    github: "https://github.com/Harshitjain-11/College-Enquiry-Chatbot",
    demo: "https://college-enquiry-chatbot-production.up.railway.app/",
    preview: "https://raw.githubusercontent.com/Harshitjain-11/College-Enquiry-Chatbot/main/architecture.png",
    featured: true,
    architecture: [
      { name: "Browser", kind: "INTERFACE", detail: "The repository documents a vanilla HTML, CSS and JavaScript interface that sends student questions to the Flask application." },
      { name: "Flask", kind: "WEB SERVER", detail: "app.py serves the chatbot and routes user messages into the modular NLP and response flow." },
      { name: "NLP pipeline", kind: "INTENT + ENTITIES", detail: "Exact matches, keyword boosts and TF-IDF cosine similarity classify intent; extraction and context handling are separate modules." },
      { name: "Knowledge base", kind: "JSON DATA", detail: "Structured JSON files supply intents, FAQs and college information for response generation." },
      { name: "SQLite", kind: "PERSISTENCE", detail: "The repository documents SQLite storage for appointments, leads and conversation logs." },
    ],
    caseStudy: {
      overview: "CampusAssist is an intelligent chatbot designed to help prospective students access institutional information instantly, without waiting for manual responses from college staff.",
      motivation: "College enquiry desks are overwhelmed during admission seasons. Students often ask repetitive questions that could be automated, freeing staff for complex queries.",
      process: "Started with intent classification using TF-IDF, then added keyword boosting for domain-specific terms, and finally integrated entity extraction for structured responses.",
      decisions: "Chose a hybrid multi-strategy scoring approach over a single ML model to handle the diversity of student queries (formal, casual, Hinglish) without requiring a large labeled dataset.",
      challenges: "Handling Hinglish (Hindi-English mixed) queries was the biggest challenge. Solved by normalizing text and using fuzzy matching alongside cosine similarity.",
      learnings: "Learned that hybrid approaches often outperform single-model solutions for domain-specific NLP tasks with limited training data.",
    },
  },
  {
    number: "02",
    name: "DINEaus",
    subtitle: "Food Ordering & Table Reservation Platform",
    type: "FULL-STACK · AI CHATBOT",
    category: "fullstack",
    problem: "Restaurants need a unified system for food ordering, table reservations and real-time communication — not three separate tools.",
    solution: "Built a full-stack platform with Node.js/Express serving the web app (EJS, Socket.IO for real-time order tracking) backed by MySQL, plus DineBot — an independent Flask chatbot microservice using scikit-learn for intent classification with Groq API / Llama-3.1 fallback for open-ended queries, and spaCy for entity extraction (dishes, quantities, dates, guest counts).",
    challenge: "Bridging two runtime environments (Node.js web server + Python AI service) into a seamless chatbot UX — achieved through internal REST API calls between microservices.",
    stack: ["Node.js", "Express", "Flask", "MySQL", "Socket.IO", "spaCy", "scikit-learn", "Groq / Llama-3.1"],
    github: "https://github.com/Harshitjain-11/DINEaus",
    demo: null,
    preview: "https://raw.githubusercontent.com/Harshitjain-11/DINEaus/main/docs/screenshots/home.png",
    featured: true,
    architecture: [
      { name: "Customer UI", kind: "EJS WEB APP", detail: "DINEaus serves customer ordering, reservations and restaurant operations through a Node.js and Express web application rendered with EJS." },
      { name: "Express", kind: "WEB SERVER", detail: "The README describes Express routes for the web product and internal REST calls to the separate DineBot service." },
      { name: "MySQL", kind: "APPLICATION DATA", detail: "The web application uses a configured MySQL database for its restaurant, menu, order and reservation flows." },
      { name: "Socket.IO", kind: "LIVE EVENTS", detail: "Socket.IO connects real-time parts of the product, including order progress updates." },
      { name: "DineBot", kind: "FLASK SERVICE", detail: "A separate Python Flask service handles the food assistant; it uses NLP and a Groq/Llama fallback for open-ended queries." },
    ],
    caseStudy: {
      overview: "DINEaus is a comprehensive restaurant management platform that integrates food ordering, table reservations, and AI-powered customer assistance into a single system.",
      motivation: "Restaurants juggle multiple tools for ordering, reservations, and customer communication. A unified platform reduces friction for both staff and customers.",
      process: "Built the core web platform first with Node.js/Express, then added the DineBot microservice as a separate Flask application to keep concerns separated.",
      decisions: "Chose a microservice architecture to allow the AI chatbot to scale independently and use Python's ML ecosystem while the web app runs on Node.js.",
      challenges: "Ensuring seamless communication between the Node.js web server and Python AI service while maintaining real-time responsiveness through Socket.IO.",
      learnings: "Microservice architecture adds complexity but provides flexibility — each service can be developed, deployed, and scaled independently.",
    },
  },
  {
    number: "03",
    name: "FaceVault",
    subtitle: "Real-Time Face Recognition System",
    type: "COMPUTER VISION · FLASK",
    category: "ai",
    problem: "Building a face-recognition system that works reliably in a browser with live video, handles low-light conditions, and resists basic spoofing attempts.",
    solution: "Built a Flask web app that streams live MJPEG video from the webcam, detects faces using Haar Cascade classifiers, and recognises enrolled identities using the LBPH algorithm. Includes face enrollment, model training, a gallery view, and anti-spoofing checks via eye-cascade liveness detection. Uses CLAHE preprocessing for low-light conditions and thread-safe camera/model locks for concurrent access.",
    challenge: "Achieving acceptable recognition accuracy and anti-spoofing without deep learning — solved with CLAHE preprocessing, multi-cascade liveness checks and configurable confidence thresholds.",
    stack: ["Python", "Flask", "OpenCV", "Haar Cascade", "LBPH", "NumPy"],
    github: "https://github.com/Harshitjain-11/FaceVault-Face-Recognition-System",
    demo: null,
    featured: true,
    architecture: [
      { name: "Browser", kind: "DASHBOARD", detail: "The README describes a browser dashboard for enrollment, gallery review, training controls and live recognition feedback." },
      { name: "Flask", kind: "WEB APP", detail: "Flask coordinates enrollment, gallery, training and MJPEG stream routes in the application." },
      { name: "Camera workers", kind: "THREADS + LOCKS", detail: "Background camera workers and decoupled locks reduce frame contention in the live stream." },
      { name: "OpenCV", kind: "DETECTION + PREPROCESS", detail: "Haar cascades locate faces; the pipeline crops and normalizes face regions and applies CLAHE for contrast." },
      { name: "LBPH", kind: "RECOGNITION", detail: "The local LBPH recognizer is retrained from enrolled samples and used for live identity predictions." },
    ],
    caseStudy: {
      overview: "FaceVault is a web-based face recognition system that handles enrollment, training, and real-time recognition with anti-spoofing capabilities.",
      motivation: "Wanted to build a practical computer vision application that works with consumer hardware and handles real-world challenges like poor lighting.",
      process: "Started with basic face detection, then added LBPH recognition, and finally implemented anti-spoofing and low-light handling.",
      decisions: "Used classical computer vision (Haar + LBPH) instead of deep learning to keep the system lightweight and deployable without GPU requirements.",
      challenges: "Low-light recognition accuracy was poor until CLAHE preprocessing was added. Anti-spoofing with eye-cascade liveness was a pragmatic solution within the classical CV constraints.",
      learnings: "Classical CV techniques remain valuable for resource-constrained deployments. Preprocessing (like CLAHE) can significantly improve accuracy without model changes.",
    },
    note: "Uses classical computer vision (Haar + LBPH), not deep learning.",
  },
];

// ── Credentials ──────────────────────────────────────────────────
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

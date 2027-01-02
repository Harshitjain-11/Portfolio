import { CREDENTIALS, IDENTITY, PROJECTS, SKILLS, SOCIAL_LINKS } from "./portfolioData.js";

const projectById = id => PROJECTS.find(project => project.id === id);
const action = (label, href) => ({ label, href });
const contact = action("Contact Harshit", "#contact");
const work = action("Selected work", "#projects");
const resume = action("Download resume", IDENTITY.resumeUrl);
const intro = {
  text: `Harshit is an AI and full-stack developer based in ${IDENTITY.location}. He builds conversational AI, computer vision tools and web applications.`,
  actions: [action("About Harshit", "#about"), work],
};

function projectReply(project, q) {
  const actions = [{ label: project.demo ? "View demo" : "Case study", project: project.id }];
  if (project.repo) actions.push(action("Source code", project.repo));
  let description = project.built.replace(/^I /, "Harshit ");
  if (/stack|tools|tech|framework|language/.test(q)) description = project.stack.join(", ") + ".";
  else if (/architecture|architected/.test(q)) description = project.architecture.join(" → ") + ".";
  else if (/outcome|result|impact/.test(q)) description = project.outcome;
  else if (/problem|why/.test(q)) description = project.problem;
  return { text: project.name + " — " + description, project: project.id, actions };
}

// Local answers only. A future server adapter can use the same question,
// history and reply shape. Keep action URLs and project IDs under site control.
export async function getPortfolioReply(question, history = []) {
  const q = question.toLowerCase().replaceAll("résumé", "resume").trim();
  const compact = q.replace(/[^a-z0-9]/g, "");
  const named = PROJECTS.find(project => compact.includes(project.name.toLowerCase().replace(/[^a-z0-9]/g, "")));
  const previous = projectById(history.at(-1)?.reply.project);
  const followUp = /\b(it|its|that|this|demo|repo|source|architecture|outcome|problem|isme|iska|iski|uska|uski)\b/.test(q);

  if (/\b(resume|cv)\b|रिज्यूमे/.test(q)) {
    return { text: "Here’s Harshit’s résumé in PDF format.", actions: [resume] };
  }
  if (/salary|\b(age|rate|rates)\b|phone|years? of experience|pricing|charges|degree|college name/.test(q)) {
    return { text: "That detail isn’t in the portfolio. Harshit can answer directly.", actions: [contact] };
  }
  if (named) return projectReply(named, q);
  if (/linkedin|github/.test(q)) {
    return { text: "You can find Harshit’s work and professional profile here.",
      actions: [action("GitHub", SOCIAL_LINKS.github), action("LinkedIn", SOCIAL_LINKS.linkedin)] };
  }
  if (/hire|contact|email|e-mail|reach|available|availability|full.time|freelance|hiring|job|संपर्क/.test(q)) {
    return { text: `${IDENTITY.availability}. Email Harshit at ${IDENTITY.email}. He aims to reply within two working days.`,
      actions: [contact, resume] };
  }
  if (/badge|certific|credential|training|kaggle|oracle|uipath|salesforce/.test(q)) {
    const issuers = [...new Set(CREDENTIALS.badges.map(item => item.issuer))];
    return { text: "Harshit has badges from " + issuers.join(", ") + ". The credentials section has the records and verification links.",
      actions: [action("View credentials", "#credentials")] };
  }
  if (/restaurant|food delivery|dinebot/.test(q)) return projectReply(projectById("dineaus"), q);
  if (/recognition|opencv|computer vision/.test(q)) return projectReply(projectById("face-vision"), q);
  if (/chatbot demo|admissions?/.test(q)) return projectReply(projectById("campusassist"), q);
  if (previous && followUp) return projectReply(previous, q);
  if (/chatbot|chat bot|demo/.test(q)) return projectReply(projectById("campusassist"), q);
  if (/tech|stack|skill|tools|framework|language|python|react|स्किल/.test(q)) {
    return { text: `Harshit works with ${SKILLS.programming.items.join(", ")}. His projects use React, Node.js, Flask, scikit-learn and OpenCV.`,
      actions: [action("Full tech stack", "#stack")] };
  }
  if (/services?|offer|rag\b|client|business/.test(q)) {
    return { text: "Harshit offers business chatbots, document search with RAG, full-stack web apps and computer vision tools.",
      actions: [action("Explore services", "#services"), contact] };
  }
  if (/project|work|build|built|portfolio|banaya|kya (karta|banata)|प्रोजेक्ट/.test(q)) {
    return { text: "Harshit builds conversational AI, restaurant software, computer vision tools and developer apps. Explore a case study below.",
      actions: PROJECTS.map(project => ({ label: project.name, project: project.id })) };
  }
  if (/who are you|your name|tum kaun/.test(q)) return { text: "I’m Bit, Harshit’s portfolio assistant. Ask me about his work or how to reach him.", actions: [work, contact] };
  if (/\b(hi|hello|hey|about|who|where|location|based|harshit|kaun|kahan|batao|experience)\b|हर्षित|कौन|बारे/.test(q)) return intro;
  return { text: "I can help with Harshit’s projects, skills, credentials and availability. For anything else, you can reach him directly.",
    actions: [work, contact] };
}

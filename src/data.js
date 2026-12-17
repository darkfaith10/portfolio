export const me = {
  name: "Vijay Kumar Singh",
  role: "Full Stack Developer",
  location: "Pune, India",
  email: "kumarsinghvijay985@gmail.com",
  github: "https://github.com/darkfaith10",
  linkedin: "https://www.linkedin.com/in/vijay-kumar-singh-darkfaith/",
  tagline: "I build fast, reliable web products across the stack, from ranking feeds and payment flows to AI-powered apps.",
  about: [
    "I'm a full stack developer with two years of experience building and improving production web applications with React, Node.js, Express and MongoDB.",
    "At Divridh I work across product discovery, backend APIs, payment flows and production performance, with a focus on making projects easier to find through ranking, keyword search and feed optimisation.",
    "Outside work I build AI-powered tools: a learning app that turns documents into revision cards, and an assistant that generates social media ad content.",
  ],
};

export const experience = [{
  company: "Divridh", role: "Full Stack Developer", period: "Nov 2024 – Present",
  stack: ["React", "JavaScript", "Node.js", "Express.js", "MongoDB", "Redis", "AWS EC2"],
  points: [
    "Built project discovery and recommendation features, with dedicated feeds for popular campaigns and a ranked discovery feed.",
    "Implemented a multi-signal ranking system using project recency, user engagement and funding activity.",
    "Used MongoDB aggregation pipelines to filter and rank eligible projects, and built keyword search across titles, descriptions and metadata.",
    "Cut discovery feed API latency by 80% (200ms to 40ms) by caching ranked results in Redis with TTL-based refresh and invalidation.",
    "Optimised aggregation pipelines with indexes and early $match stages, reducing feed query time.",
    "Reduced listing page image load time by ~40% via lazy loading and media delivery.",
    "Implemented payment and account workflows: server-side order creation, webhook verification, idempotent event handling, Google OAuth 2.0 and protected routes.",
    "Supported production deployment and maintenance on AWS EC2 using PM2 and Nginx.",
  ],
}];

export const stats = [
  { value: "80%", label: "faster feed API" },
  { value: "~40%", label: "faster image loads" },
  { value: "2 yrs", label: "production experience" },
];

// TODO: set `repo` (GitHub URL) and `live` (deployed URL) for each project. Empty values hide the icon.
export const fallbackProjects = [
  { title: "AI Revision Card Generator",
    blurb: "A study tool that turns PDFs, images and URLs into Q&A revision cards using the Gemini API.",
    bullets: ["BullMQ (Redis) queues keep file handling and AI generation off the synchronous request path.", "Frontend and backend deployed separately on Vercel and Render."],
    stack: ["Next.js", "TypeScript", "Gemini API", "MongoDB", "BullMQ"], live: "https://ai-gen-quecards-p82f.vercel.app", repo: "" /* TODO: repo link */ },
  { title: "AI Powered Social Media Advertising Agent",
    blurb: "Generates ad scripts, hooks, captions, CTAs and image creatives from a business's details and brand preferences.",
    bullets: ["Django REST APIs capture business info, audience, objectives and brand preferences.", "Gemini for copy and OpenAI image generation for multiple creative variations."],
    stack: ["Python", "Django", "React", "MongoDB", "Gemini", "OpenAI"], live: "" /* TODO */, repo: "" /* TODO: repo link */ },
];

export const skills = {
  Languages: ["JavaScript", "Python", "Java (DSA)"],
  Frontend: ["React", "Next.js", "TypeScript", "HTML5", "CSS3", "Tailwind"],
  "Backend & APIs": ["Node.js", "Express.js", "REST APIs", "Redis", "OAuth 2.0", "JWT", "Webhooks"],
  "Databases & Tools": ["MongoDB", "PostgreSQL", "MySQL", "AWS EC2", "Git", "GitHub"],
};

export const education = [
  { school: "Vishwakarma Institute of Technology, Pune", degree: "B.Tech", year: "2024", note: "CGPA 8.12" },
  { school: "CBSE Class XII", degree: "", year: "2019", note: "91.6%" },
  { school: "CBSE Class X", degree: "", year: "2017", note: "CGPA 10" },
];

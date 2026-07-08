/**
 * Single source of truth for the portfolio.
 * Every fact here comes straight from Chamikara's QA résumé.
 */

export const profile = {
  name: "Chamikara Bandara",
  role: "QA Engineer",
  roleLong: "Quality Assurance Engineer · Automation · Full-Stack Tester",
  tagline: "I break software before your users do.",
  summary:
    "Computer science undergraduate with hands-on QA experience, seeking a quality assurance engineering role. I turn messy requirements into reliable software through automation, meticulous manual testing, and an eye for the edge cases everyone else misses.",
  location: "Colombo, Sri Lanka",
  email: "chamikaramalinda1@gmail.com",
  phone: "+94 70 191 4133",
  phoneHref: "+94701914133",
  linkedin: "https://www.linkedin.com/in/thechamikara",
  github: "https://github.com/chamikara-bandara",
  resume: "/Chamikara_Bandara_Resume.pdf",
  portrait: "/dp.jpeg",
  status: "Open to QA Engineering roles",
} as const;

/** "Testing 101" - Chamikara's QA brand + LinkedIn post series. */
export const brand = {
  name: "Testing 101",
  logo: "/testing101.svg",
  texture: "/testing101.png", // rasterized logo for the WebGL plaque (SVG textures are unreliable)
  icon: "/testing101-icon.svg",
  tagline: "My QA series on LinkedIn, breaking down testing one concept at a time.",
  cta: "Follow the series",
  href: "https://www.linkedin.com/in/thechamikara",
} as const;

/** The lines the hero "test runner" prints on load - the signature moment. */
export const testSuite: { file: string; name: string; ms: number }[] = [
  { file: "identity.spec.ts", name: "is a QA Engineer", ms: 12 },
  { file: "automation.spec.ts", name: "automates UI + API with Playwright", ms: 9 },
  { file: "backend.spec.ts", name: "validates services with Swagger & Postman", ms: 14 },
  { file: "shipping.spec.ts", name: "shipped 6 full-stack products", ms: 7 },
  { file: "education.spec.ts", name: "BSc Computer Science · UCSC", ms: 5 },
  { file: "mindset.spec.ts", name: "finds the edge case you didn't", ms: 3 },
];

export const experience: {
  role: string;
  company: string;
  location: string;
  period: string;
  status: "passing" | "running";
  points: string[];
}[] = [
  {
    role: "QA Intern",
    company: "Coding Legends",
    location: "Colombo, Sri Lanka",
    period: "Present",
    status: "running",
    points: [
      "Automating ongoing projects with Playwright to test UI components and API endpoints.",
      "Writing and executing manual test cases to verify software quality and functionality.",
      "Performing API testing with Swagger to validate backend services.",
      "Collaborating with developers to identify, document, and track defects through resolution.",
      "Participating in test planning, test-case design, and regression testing.",
    ],
  },
];

export const skillGroups: {
  category: string;
  key: string;
  skills: { name: string; note?: string }[];
}[] = [
  {
    category: "Testing & QA",
    key: "qa",
    skills: [
      { name: "Playwright" },
      { name: "Selenium WebDriver" },
      { name: "Postman" },
      { name: "Swagger" },
      { name: "TestNG" },
    ],
  },
  {
    category: "Languages",
    key: "lang",
    skills: [
      { name: "JavaScript" },
      { name: "Java" },
      { name: "Python" },
      { name: "C / C++" },
      { name: "PHP" },
      { name: "SQL" },
    ],
  },
  {
    category: "Frontend",
    key: "fe",
    skills: [
      { name: "React.js" },
      { name: "React Native" },
      { name: "Flutter" },
      { name: "Tailwind CSS" },
      { name: "HTML5 / CSS3" },
    ],
  },
  {
    category: "Backend & Data",
    key: "be",
    skills: [
      { name: "Node.js / Express" },
      { name: "MongoDB" },
      { name: "PostgreSQL" },
      { name: "MySQL" },
    ],
  },
  {
    category: "Tooling & DevOps",
    key: "ops",
    skills: [
      { name: "Git & GitHub" },
      { name: "Docker" },
      { name: "Jenkins", note: "learning" },
    ],
  },
];

export const projects: {
  title: string;
  blurb: string;
  stack: string[];
  tags: string[];
  featured?: boolean;
}[] = [
  {
    title: "Elderlink",
    blurb:
      "Connected-care platform for elders: a full-stack web app plus a cross-platform mobile app with a real-time SOS system, geolocation tracking, push notifications, and persistent WebSocket connections for instant ambulance dispatch.",
    stack: ["PERN Stack", "React Native", "WebSocket", "Geolocation"],
    tags: ["Full-stack", "Mobile", "Real-time"],
    featured: true,
  },
  {
    title: "PingUp",
    blurb:
      "A fully functional social media web app with secure Clerk authentication, Inngest-powered background jobs and scheduled tasks, and ImageKit for optimized media storage and fast delivery.",
    stack: ["MERN Stack", "Clerk", "Inngest", "ImageKit"],
    tags: ["Full-stack", "Auth", "Social"],
    featured: true,
  },
  {
    title: "Chat App - AI Voice Assistant",
    blurb:
      "A mobile assistant with voice interaction: OpenAI's ChatGPT API for conversation, DALL·E for AI-generated images from prompts, and a voice-to-text / text-to-speech interface.",
    stack: ["Flutter", "OpenAI API", "DALL·E", "Speech"],
    tags: ["Mobile", "AI"],
  },
  {
    title: "Cruise4You",
    blurb:
      "A web-based vehicle rental facilitation system connecting owners with customers for smooth bookings, with secure image upload and retrieval via Firebase Storage.",
    stack: ["MERN Stack", "Firebase Storage"],
    tags: ["Full-stack", "Marketplace"],
  },
  {
    title: "Leafground Automation",
    blurb:
      "Automated end-to-end test scripts validating elements and functionality across a demo web app, with cross-browser testing to guarantee consistent behavior.",
    stack: ["Java", "Selenium WebDriver", "TestNG"],
    tags: ["QA", "Automation"],
  },
  {
    title: "Traventure",
    blurb:
      "A train scheduling and trip-planning web app: comprehensive trip planning, secure online ticket booking, and a dynamic schedule viewer with search filters.",
    stack: ["HTML", "CSS", "JS", "PHP", "MySQL"],
    tags: ["Web", "Booking"],
  },
];

export const certifications: {
  title: string;
  issuer: string;
  date: string;
}[] = [
  { title: "Introduction to Software Testing", issuer: "Simplilearn", date: "Oct 2025" },
  { title: "Machine Learning using Python", issuer: "Simplilearn", date: "Oct 2025" },
  { title: "MultiCloud Network Associate", issuer: "Aviatrix", date: "Oct 2025" },
  { title: "Prompt Design in Vertex AI", issuer: "Google Cloud", date: "Jan 2025" },
  { title: "AWS Educate - Cloud 101", issuer: "Amazon Web Services", date: "Aug 2024" },
];

/** The headline certification, given hero treatment in the section. */
export const featuredCert = {
  title: "ISTQB Certified Tester",
  level: "Foundation Level (CTFL)",
  issuer: "ISTQB",
  blurb:
    "The globally recognized standard for software testing. Covers the fundamentals of test design, techniques, and process, the backbone of professional QA.",
  abbr: "CTFL",
} as const;

export const education: {
  school: string;
  detail: string;
  period: string;
  meta?: string;
}[] = [
  {
    school: "University of Colombo School of Computing",
    detail: "BSc in Computer Science",
    period: "2023 - 2026",
    meta: "Colombo, Sri Lanka",
  },
  {
    school: "Nalanda College",
    detail: "G.C.E. Advanced Level - 2A / 1B",
    period: "2021",
    meta: "Colombo, Sri Lanka",
  },
  {
    school: "Nalanda College",
    detail: "G.C.E. Ordinary Level - 9A",
    period: "2017",
    meta: "Colombo, Sri Lanka",
  },
];

export const leadership: {
  role: string;
  org: string;
  period: string;
  points: string[];
}[] = [
  {
    role: "President",
    org: "Colombo Beacon",
    period: "2025 - 2026",
    points: [
      "Lead the largest youth organization at the University of Colombo, focused on creative content and digital storytelling.",
      "Coordinate projects that grow student engagement and content-creation skills.",
    ],
  },
  {
    role: "Committee Member",
    org: "CSSL GenZ Chapter · UCSC",
    period: "2025 - 2026",
    points: [
      "Organize tech events and workshops that bridge academic learning with industry exposure.",
      "Collaborate with peers to foster innovation and professional development.",
    ],
  },
  {
    role: "Content Lead",
    org: "Exploration Club · UCSC",
    period: "2024 - 2025",
    points: [
      "Managed content creation and outreach for educational initiatives.",
      "Supported efforts to widen education access for underprivileged schools.",
    ],
  },
];

export const softSkills = [
  "Team Collaboration",
  "Critical Thinking",
  "Communication",
  "Problem Solving",
  "Creativity",
  "Adaptability",
] as const;

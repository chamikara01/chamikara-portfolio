/**
 * Single source of truth for the portfolio.
 * Every fact here comes straight from Chamikara's QA résumé.
 */

export const profile = {
  name: "Chamikara Bandara",
  role: "QA Engineer",
  title: "Junior Developer (QA)",
  company: "Coding Legends",
  roleLong: "Junior Developer (QA) · Automation · Full-Stack Tester",
  tagline: "I break software before your users do.",
  summary:
    "Motivated computer science student with hands-on QA experience, applying testing methodologies and analytical skills to ensure software quality. I turn messy requirements into reliable software through automation, meticulous manual testing, and an eye for the edge cases everyone else misses.",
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

/** "Testing 101" - Chamikara's QA brand: a LinkedIn series and a bug tracker. */
export const brand = {
  name: "Testing 101",
  logo: "/testing101.svg",
  texture: "/testing101.png", // rasterized logo for the WebGL plaque (SVG textures are unreliable)
  icon: "/testing101-icon.svg",
  tagline:
    "My QA brand: a LinkedIn series breaking down testing one concept at a time, and a bug tracker built on the same principle.",
  cta: "Follow the series",
  href: "https://www.linkedin.com/in/thechamikara",
  /** What lives under the brand today. */
  strands: ["LinkedIn series", "Bug tracker", "QA fundamentals"],
} as const;

/** The lines the hero "test runner" prints on load - the signature moment. */
export const testSuite: { file: string; name: string; ms: number }[] = [
  { file: "identity.spec.ts", name: "is a Junior Developer (QA)", ms: 12 },
  { file: "automation.spec.ts", name: "automates UI + API with Playwright", ms: 9 },
  { file: "backend.spec.ts", name: "validates services with Swagger & Postman", ms: 14 },
  { file: "certification.spec.ts", name: "is ISTQB CTFL certified", ms: 6 },
  { file: "shipping.spec.ts", name: "shipped 8 full-stack products", ms: 7 },
  { file: "education.spec.ts", name: "BSc Computer Science · UCSC", ms: 5 },
  { file: "mindset.spec.ts", name: "finds the edge case you didn't", ms: 3 },
];

/** Headline numbers, used for the metrics band under About. */
export const stats: { value: number; suffix?: string; label: string; note: string }[] = [
  { value: 8, label: "products shipped", note: "web · mobile · automation" },
  { value: 6, label: "certifications", note: "led by ISTQB CTFL" },
  { value: 3, label: "leadership roles", note: "across UCSC & Colombo Beacon" },
  { value: 100, suffix: "%", label: "edge cases chased", note: "to resolution, with the devs" },
];

export const experience: {
  company: string;
  location: string;
  status: "passing" | "running";
  /** Newest first - a promotion track inside one company. */
  roles: { title: string; period: string; current?: boolean }[];
  points: string[];
}[] = [
  {
    company: "Coding Legends",
    location: "Colombo, Sri Lanka",
    status: "running",
    roles: [
      { title: "Junior Developer (QA)", period: "May 2026 - Present", current: true },
      { title: "QA Intern", period: "Nov 2025 - May 2026" },
    ],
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
      { name: "TypeScript" },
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
      { name: "Next.js" },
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
      { name: "Supabase" },
      { name: "PostgreSQL" },
      { name: "MongoDB" },
      { name: "MySQL" },
    ],
  },
  {
    category: "Tooling & DevOps",
    key: "ops",
    skills: [
      { name: "Git & GitHub" },
      { name: "Docker" },
      { name: "Vercel" },
      { name: "Jenkins", note: "learning" },
    ],
  },
];

export const projects: {
  title: string;
  blurb: string;
  /** Shown on featured cards instead of a long clamped paragraph. */
  highlights?: string[];
  stack: string[];
  tags: string[];
  featured?: boolean;
}[] = [
  {
    title: "Cadence",
    blurb:
      "Project-management workspace where managers plan projects, track tasks and milestones, log risks, manage budgets, and run meetings in one place.",
    highlights: [
      "Derives on-track / at-risk / off-track status automatically from dates, budget, and open risks.",
      "Team workspaces with four permission levels enforced in the database.",
      "Google Calendar integration with Meet links and email summaries.",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "React"],
    tags: ["Full-stack", "SaaS", "RBAC"],
    featured: true,
  },
  {
    title: "Testing 101 Bug Tracker",
    blurb:
      "A defect-tracking tool built by a tester, for testers: log bugs with repro steps, expected vs. actual, URL, browser, and OS, then drive them to closed.",
    highlights: [
      "Severity and priority ratings surface exactly what is blocking a release.",
      "Project workspaces with email invites, screenshot uploads, and a full activity log.",
      "Soft delete with a trash view, so a deleted bug is restored, not lost.",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "React"],
    tags: ["QA", "Full-stack", "Tooling"],
    featured: true,
  },
  {
    title: "Elderlink",
    blurb:
      "Connected-care platform for elders: a full-stack web app plus a cross-platform mobile app built for emergencies.",
    highlights: [
      "Real-time SOS emergency system with live geolocation tracking.",
      "Persistent WebSocket connections for immediate ambulance dispatch.",
      "Push notifications across web and React Native mobile.",
    ],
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
  },
  {
    title: "Leafground Automation",
    blurb:
      "Automated end-to-end test scripts validating elements and functionality across a demo web app, with cross-browser testing to guarantee consistent behavior.",
    stack: ["Java", "Selenium WebDriver", "TestNG"],
    tags: ["QA", "Automation"],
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
  issuer: "International Software Testing Qualifications Board",
  date: "May 2026",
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
    period: "2023 - Present",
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
    period: "2025 - Present",
    points: [
      "Lead the largest youth organization at the University of Colombo, focused on creative content and digital storytelling.",
      "Coordinate projects that grow student engagement and content-creation skills.",
    ],
  },
  {
    role: "Committee Member",
    org: "CSSL GenZ Chapter · UCSC",
    period: "2025 - Present",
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

/**
 * Academic referees. Contact details are deliberately withheld from the public
 * page - they are on the résumé, which is where they belong.
 */
export const references: { name: string; title: string; org: string }[] = [
  {
    name: "Dr. Kasun Gunawardane",
    title: "Senior Lecturer",
    org: "University of Colombo School of Computing",
  },
  {
    name: "Dr. HND Thilini",
    title: "Senior Lecturer",
    org: "University of Colombo School of Computing",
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

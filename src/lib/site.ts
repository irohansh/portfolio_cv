export const site = {
  name: "Rohan Sharma",
  role: "Software Development Engineer",
  location: "Chennai, India",
  tagline:
    "I enjoy staying on top of what's new in tech and putting it to work — always learning something exciting, and always building something with it.",
  githubUsername: "irohansh",
  email: "irohansh235@gmail.com",
  url: "https://irohansh.tech",
  // Direct-download form of the Drive share link
  // (https://drive.google.com/file/d/1K98A3oPAcSmFfgMd3eUe_WP7jBl4cHtE/view?usp=sharing).
  // Drive serves this with Content-Disposition: attachment, so it downloads instead of opening the viewer.
  resume:
    "https://drive.google.com/uc?export=download&id=1K98A3oPAcSmFfgMd3eUe_WP7jBl4cHtE",
  socials: {
    github: "https://github.com/irohansh",
    linkedin: "https://www.linkedin.com/in/rohansharma89",
    twitter: "https://x.com/nightmarefiend0",
    leetcode: "https://leetcode.com/irohansh",
  },
} as const;

export const navLinks = [
  { label: "Education", href: "#education" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Publications", href: "#publications" },
  { label: "Certifications", href: "#certifications" },
] as const;

export const education = [
  {
    degree: "Bachelor of Technology in Computer Science & Engineering",
    institution: "Vellore Institute of Technology, Chennai",
    period: "2023 — 2027",
    cgpa: "9.1",
    intro:
      "College taught me consistency as much as computer science. Through coursework in systems, databases, and networks, I kept one simple routine: understand the concept in class, then build something with it before the week ended. That habit — steady, unglamorous, repeated — is where most of my growth has come from.",
    coursework: [
      "Data Structures & Algorithms",
      "Operating Systems",
      "Database Management Systems",
      "Computer Networks",
      "Object-Oriented Programming",
    ],
  },
] as const;

export const experience = [
  {
    role: "SDE Intern",
    company: "Cestrum",
    location: "Chennai, India",
    period: "Oct 2025 — Jun 2026",
    summary:
      "Worked on the backend of a community platform serving 10K+ users.",
    highlights: [
      "Designed and developed REST APIs with Node.js and Express.js, securing 10+ endpoints with middleware for JWT authentication, Google OAuth 2.0, and RBAC.",
      "Implemented WebSocket-based communication to replace HTTP polling, delivering sub-second notifications and live feed updates alongside 5 backend modules for content management and user engagement.",
      "Optimized MongoDB schemas, compound indexing, and query execution to reduce latency by 30% on high-traffic endpoints, improving scalability under load.",
      "Documented and tested 10+ API endpoints with Postman and Swagger, standardizing error handling and HTTP status codes across services in an Agile team using Git.",
    ],
    stack: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
      "WebSockets",
      "JWT",
      "OAuth 2.0",
      "Git",
    ],
  },
  {
    role: "DevOps Intern",
    company: "Comviva",
    location: "Gurugram, India",
    period: "May 2025 — Jul 2025",
    summary:
      "Managed cloud infrastructure and automated delivery pipelines.",
    highlights: [
      "Reduced environment provisioning time from 2 hours to 20 minutes by codifying AWS infrastructure (EC2, RDS, VPC, IAM, S3) as version-controlled Terraform modules.",
      "Eliminated 5 manual steps across build, test, and image publishing by automating deployment for a Dockerized Linux application with a GitHub Actions CI/CD pipeline.",
    ],
    stack: ["Terraform", "AWS", "GitHub Actions", "Docker", "Linux", "CI/CD"],
  },
] as const;

export const skills = [
  {
    category: "Languages",
    items: ["Go", "TypeScript", "JavaScript", "Java", "C++", "SQL"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express", "Next.js", "Prisma", "REST APIs", "React"],
  },
  {
    category: "Data & Infra",
    items: ["PostgreSQL", "Docker", "AWS", "Linux", "Git", "Vercel"],
  },
  {
    category: "Practices",
    items: ["System Design", "Data Structures & Algorithms"],
  },
] as const;

export const publications = [
  {
    title:
      "Certified Defense against Adversarial Patches on Traffic Signs via Mask-Aware Training",
    venue: "arXiv",
    date: "Nov 23, 2026",
    // Official arXiv wordmark, self-hosted from
    // https://static.arxiv.org/static/design-system/latest/logos/arxiv-logo.svg
    logo: "/arxiv-logo.svg",
    url: "https://arxiv.org/abs/2611.30840",
  },
] as const;

export const certifications = [
  {
    name: "AWS Certified Solutions Architect — Associate",
    issuer: "Amazon Web Services",
    badge:
      "https://images.credly.com/size/340x340/images/0e284c3f-5164-4b21-8660-0d84737941bc/image.png",
    verifyUrl:
      "https://www.credly.com/badges/391e1ab9-aee4-470d-84c0-7a483505280d",
  },
  {
    name: "Oracle Certified Professional: Java SE 17 Developer",
    issuer: "Oracle",
    badge: "https://brm-workforce.oracle.com/pdf/certview/images/OCPJSE17.png",
    verifyUrl:
      "https://catalog-education.oracle.com/ords/certview/sharebadge?id=B3AD49F22B25A11FBC9E00237AA3F0778E7CCD95D0326FEB2BE130D602BCDD5D",
  },
] as const;

/**
 * Repos shown in the Projects section, in this order. Descriptions,
 * stacks and homepages here override whatever is (or isn't) set on GitHub —
 * the star counts and primary language still come live from the API.
 * A homepage (from here or GitHub) adds a "Live" link to the card.
 */
export const featuredRepos: Record<
  string,
  { description: string; stack: readonly string[]; homepage?: string }
> = {
  dias: {
    description:
      "Live map of earthquakes and cyclones (USGS + NASA EONET) with email alerts for your own area. Serverless on AWS (Lambda, DynamoDB, SQS, SNS, CloudFront), built with Terraform.",
    stack: ["TypeScript", "React", "Leaflet", "AWS", "Serverless", "Terraform"],
    homepage: "https://d1loxk09fkd1ci.cloudfront.net",
  },
  IncidentOS: {
    description:
      "An incident-management platform that meets engineers where they already are — Slack and GitHub. AI-assisted triage sits on a hardened Express and PostgreSQL backend, with schema-validated APIs and rate limiting built in from day one.",
    stack: ["TypeScript", "Next.js", "Express", "PostgreSQL", "Slack API"],
  },
  autoreload: {
    description:
      "A zero-dependency live-reload CLI for Go that I designed and built myself. It watches your files, debounces the noise, and cleanly restarts your server on every save — all on top of fsnotify, no hot-reload frameworks involved.",
    stack: ["Go", "fsnotify", "CLI"],
  },
  MergeMind: {
    description:
      "A pull-request reviewer that works the way a good team does. A planner agent reads the diff and delegates to security, logic, and style specialists running in parallel, then a synthesiser folds everything into one clean, deduplicated review comment on the PR.",
    stack: ["TypeScript", "Node.js", "AI Agents", "GitHub API"],
  },
};

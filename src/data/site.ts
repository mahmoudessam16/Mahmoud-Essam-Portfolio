// ─────────────────────────────────────────────────────────────
// All copy lives here; components only arrange it.
// Facts come from Mahmoud Essam Mourad's CV (2026). The case-study
// narratives restate those facts as Problem → Approach → Result;
// review them before publishing and add real numbers where you have them.
// ─────────────────────────────────────────────────────────────

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const person = {
  name: "Mahmoud Essam",
  fullName: "Mahmoud Essam Mourad",
  mark: "ESSAM",
  role: "Full-Stack Software Engineer",
  location: "Heliopolis, Cairo, EG",
  email: "mahmoudemourad29@gmail.com",
  github: "https://github.com/mahmoudessam16",
  linkedin: "https://www.linkedin.com/in/mahmoud-essam-mourad",
  cv: "/Mahmoud-Essam-CV.pdf",
  description:
    "Mahmoud Essam is a Full-Stack Software Engineer in Cairo, Egypt, turning tangled business problems into simple, maintainable systems with Laravel, PHP, Filament, Node.js, React, Next.js, TypeScript, MySQL and MongoDB.",
} as const;

export const hero = {
  /** Two-line heading: name, then title beneath it (italic, red ink). */
  heading: ["Mahmoud Essam", "Software Engineer"],
  sub: "Full-stack engineer in Cairo shipping fast, maintainable web apps with Laravel and React, from database to UI.",
  /** Headline skills only; the full stack lives in the Skills section. */
  stack: ["Laravel", "React", "Next.js", "TypeScript"],
} as const;

export type Study = {
  id: string;
  title: string;
  context: string;
  year: string;
  role: string;
  summary: string;
  stack: string[];
  scramble: string; // cube notation; the cube solves it as you read
  problem: string;
  approach: { lead: string; points: string[] };
  /**
   * The taped figure between "Thinking & solution" and "The result".
   * Without `image` it shows an ink sketch of `sketch` (the system's parts, in order).
   * To use a real screenshot: put it in /public/studies/ and set
   *   image: { src: "/studies/crm-dashboard.png", width: 1600, height: 1000 }
   */
  figure?: {
    caption: string;
    alt: string;
    sketch: string[];
    image?: { src: string; width: number; height: number };
  };
  result: {
    lead: string;
    /**
     * Impact strip. 1–4 items read best. Swap in real figures as you get them, e.g.
     *   { value: "120", label: "active users" }
     *   { value: "40 h", label: "saved per month on payroll prep" }
     *   { value: "7", label: "modules shipped" }
     */
    metrics: Metric[];
  };
};

export type Metric = { value: string; label: string };

export const studies: Study[] = [
  {
    id: "01",
    title: "Internal CRM & Biometric Attendance ERP",
    context: "Generator Design Agency",
    year: "2026",
    role: "Sole Engineer — Architecture to Servers",
    summary:
      "One internal platform for clients, people and time, built from an empty repository by one engineer.",
    stack: [
      "Laravel",
      "Filament",
      "Livewire",
      "MySQL",
      "Hikvision",
      "Webhooks",
      "DigitalOcean",
      "Nginx",
    ],
    scramble: "R U F' L D' B R' U'",
    problem:
      "Attendance came from a Hikvision face and fingerprint terminal, but turning raw punches into overtime, leave and clean timesheets was manual work. The company also needed a CRM, and its sites lived on slow shared hosting.",
    approach: {
      lead: "Treat the device, the rules and the people who read the reports as three separate problems, then connect them.",
      points: [
        "The terminal pushes every punch to a webhook endpoint, so attendance arrives on its own.",
        "A Laravel engine owns the rules: de-duplicating punches, overtime and leave.",
        "Filament gives each role exactly the screens it needs (RBAC), with timesheets and PDF/Excel reports.",
        "Moved the sites to a DigitalOcean VPS (Nginx, aaPanel) for speed and SEO.",
      ],
    },
    figure: {
      caption: "Fig. 01 — From fingerprint to timesheet",
      alt: "Sketch of the attendance pipeline: Hikvision terminal, webhook, Laravel rules engine, MySQL, Filament dashboard.",
      sketch: ["Hikvision", "Webhook", "Laravel rules", "MySQL", "Filament"],
    },
    result: {
      lead: "Live in production and used every day. Now growing a ClickUp/Jira-style project-management module.",
      metrics: [
        { value: "~6 wk", label: "empty repo → production" },
        { value: "1", label: "engineer, end to end" },
        { value: "Daily", label: "in real use" },
      ],
    },
  },
  {
    id: "02",
    title: "Multi-Tenant ERP & Rental Management Module",
    context: "Prismatecs",
    year: "2025 — 2026",
    role: "Full-stack engineer in a product team",
    summary:
      "Contributing to a multi-tenant ERP/CMS that serves more than 1,500 organizations from one codebase.",
    stack: ["PHP", "MySQL", "Multi-tenancy", "RBAC", "Validation"],
    scramble: "F R' D B' U L' F' D",
    problem:
      "When one platform serves 1,500+ organizations, every rule has to hold for all of them: who may see what, which data is valid, and which tenant it belongs to. A new rental business area also needed its own module.",
    approach: {
      lead: "Make the rules explicit first, then build features on top of them.",
      points: [
        "Implemented validation and role-based access control across the platform.",
        "Modelled rental as a clear chain: properties → contracts → approval workflows → reporting.",
        "Built each step as part of the shared multi-tenant platform, not as a one-off.",
      ],
    },
    figure: {
      caption: "Fig. 02 — The rental module, end to end",
      alt: "Sketch of the rental workflow: properties, contracts, approvals, reports.",
      sketch: ["Properties", "Contracts", "Approvals", "Reports"],
    },
    result: {
      lead: "The Real Estate Rental Management module was built inside the ERP, alongside platform-wide validation and RBAC.",
      metrics: [
        { value: "1,500+", label: "organizations on the platform" },
        { value: "4", label: "stages: property → report" },
      ],
    },
  },
  {
    id: "03",
    title: "E-Commerce & Catalog Engine",
    context: "Cartivaa · personal project",
    year: "2025",
    role: "Design, build and deploy",
    summary:
      "A full-stack store with catalog, orders, admin roles and background jobs.",
    stack: ["Next.js", "TypeScript", "MongoDB", "Clerk", "Inngest"],
    scramble: "U' R B L' F D' R' U",
    problem:
      "A store is more than product pages: orders move through states, admins need different powers, and slow work like notifications shouldn't sit inside a customer's request.",
    approach: {
      lead: "Keep the request path short and move everything else out of it.",
      points: [
        "Next.js and TypeScript for the storefront and the admin dashboards.",
        "Clerk for authentication, with role-based access for admin areas.",
        "Order workflows modelled in MongoDB.",
        "Background jobs orchestrated by Inngest, outside the request cycle.",
      ],
    },
    figure: {
      caption: "Fig. 03 — Request path vs. background work",
      alt: "Sketch of the store architecture: Next.js storefront, Clerk auth, MongoDB orders, Inngest background jobs.",
      sketch: ["Storefront", "Clerk", "MongoDB", "Inngest"],
    },
    result: {
      lead: "A complete e-commerce platform: catalog, admin dashboards, RBAC, order workflows and background jobs.",
      metrics: [
        { value: "RBAC", label: "admin roles built in" },
        { value: "Async", label: "jobs via Inngest" },
      ],
    },
  },
];

export type Portrait = {
  alt: string;
  /**
   * The taped photo card in the hero. Any photo works (JPG or PNG);
   * it is shown in full colour, cropped to 4:5 from the top.
   * Put it in /public/ and set, e.g.
   *   image: { src: "/portrait-2026.png", width: 600, height: 1085 }
   * Use a new file name when you swap photos, so caches don't show the old one.
   */
  image?: { src: string; width: number; height: number };
};

export const portrait: Portrait = {
  alt: "Portrait of Mahmoud Essam",
  image: { src: "/portrait-2026.png", width: 600, height: 1085 },
};

/** Work log, from the CV. One concise impact line per role. */
export type Role = {
  company: string;
  role: string;
  start: string;
  end: string;
  current?: boolean;
  mode: string;
  impact: string;
};

export const roles: Role[] = [
  // newest first
  {
    company: "Generator",
    role: "Full-Stack Software Engineer",
    start: "Aug 2026",
    end: "Now",
    current: true,
    mode: "Full-time · Cairo",
    impact: "Built the company CRM and attendance system solo in ~6 weeks.",
  },
  {
    company: "Prismatecs",
    role: "Full-Stack Software Engineer",
    start: "Nov 2025",
    end: "Jun 2026",
    mode: "Hybrid · Cairo",
    impact: "Rental module and RBAC for a 1,500-organization ERP.",
  },
  {
    company: "Gorilla Vibe",
    role: "Full-Stack Developer",
    start: "Aug 2025",
    end: "Oct 2025",
    mode: "Remote · 3-mo contract",
    impact: "Delivered a CMS solo: Next.js, Node.js, REST APIs, admin RBAC.",
  },
  {
    company: "Information Technology Institute (ITI)",
    role: "Full-Stack Trainee",
    start: "Feb 2025",
    end: "Jul 2025",
    mode: "Full-stack MERN · Trainee",
    impact: "Intensive full-stack MERN scholarship; awarded Best Graduation Project.",
  },
];

export const about = {
  title: "The human behind the logic",
  paragraphs: [
    "I studied Japanese translation at Al-Azhar University before I wrote production code. Carrying meaning precisely from one system to another turned out to be good training for software.",
    "I still think with pen and paper first: draw the system, name its parts, then write the smallest code that does the job well. I like problems that cross the line between hardware, servers and people, and I like leaving them simpler than I found them.",
    "Away from the keyboard: chess, the Rubik's cube (personal best 1:24) and long looks at the night sky.",
  ],
  meta: [
    { k: "Stack", v: "Laravel · React · Next.js" },
    { k: "Approach", v: "Paper first, code second" },
    { k: "Location", v: "Heliopolis, Cairo, Egypt · open to remote" },
    { k: "Cube PB", v: "1:24" },
  ],
} as const;

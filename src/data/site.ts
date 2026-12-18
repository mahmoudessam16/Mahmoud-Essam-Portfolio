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
  location: "Cairo, EG",
  email: "mahmoudemourad29@gmail.com",
  github: "https://github.com/mahmoudessam16",
  linkedin: "https://www.linkedin.com/in/mahmoud-essam-mourad",
  cv: "/Mahmoud-Essam-CV.pdf",
  description:
    "Mahmoud Essam is a Full-Stack Software Engineer in Cairo, Egypt, turning tangled business problems into simple, maintainable systems with Laravel, PHP, Filament, Node.js, React, Next.js, TypeScript, MySQL and MongoDB.",
} as const;

export const hero = {
  index: "Entry 001",
  headline: ["I break complex systems into", "clean, human-centric", "software."],
  sub: "Full-Stack Software Engineer turning tangled business problems into simple, maintainable systems.",
  stack: ["Laravel", "PHP", "Filament", "Node.js", "React", "Next.js", "TypeScript", "MySQL", "MongoDB"],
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
  result: { lead: string; facts: { value: string; label: string }[] };
};

export const studies: Study[] = [
  {
    id: "01",
    title: "Internal CRM & Biometric Attendance ERP",
    context: "Generator Design Agency",
    year: "2026",
    role: "Sole engineer: architecture to servers",
    summary:
      "One internal platform for clients, people and time, built from an empty repository by one engineer.",
    stack: ["Laravel", "Filament", "Livewire", "MySQL", "Hikvision", "Webhooks", "DigitalOcean", "Nginx"],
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
    result: {
      lead: "Live in production and used every day. Now growing a ClickUp/Jira-style project-management module.",
      facts: [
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
    result: {
      lead: "The Real Estate Rental Management module was built inside the ERP, alongside platform-wide validation and RBAC.",
      facts: [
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
    summary: "A full-stack store with catalog, orders, admin roles and background jobs.",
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
    result: {
      lead: "A complete e-commerce platform: catalog, admin dashboards, RBAC, order workflows and background jobs.",
      facts: [
        { value: "RBAC", label: "admin roles built in" },
        { value: "Async", label: "jobs via Inngest" },
      ],
    },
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
    { k: "Location", v: "Cairo, Egypt · open to remote" },
    { k: "Cube PB", v: "1:24" },
  ],
} as const;

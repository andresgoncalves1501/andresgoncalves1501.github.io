// All site copy lives here so content edits never touch markup.

export const person = {
  firstName: "André",
  lastName: "Gonçalves",
  location: "Porto, Portugal",
  roles: ["Frontend Developer", "Fullstack Developer"],
};

export const links = {
  github: "https://github.com/andresgoncalves1501",
  linkedin: "https://www.linkedin.com/in/andregoncalves1501/",
  cv: "/cv/andre-goncalves-cv.pdf",
};

export const profile =
  "Developer with 6+ years of experience building React and TypeScript applications and Node.js backends, recently focused on AI-powered features, including an MCP server. Proactive and adaptable, quick to settle into new codebases and teams, and known for a strong work rate and reliable delivery. A collaborative team player with over a year of daily agentic development in Claude Code and Cursor.";

export const skills: [string, string[]][] = [
  ["Languages", ["TypeScript", "JavaScript", "HTML", "CSS"]],
  [
    "Frontend",
    [
      "React",
      "Redux Toolkit",
      "TanStack Query",
      "TailwindCSS",
      "Storybook",
      "Socket.IO",
      "WCAG",
    ],
  ],
  [
    "Backend",
    [
      "Node.js",
      "Express.js",
      "tRPC",
      "Zod",
      "GraphQL",
      "BullMQ",
      "Ruby on Rails",
      "Stripe",
    ],
  ],
  ["Data", ["MongoDB", "Redis", "Cube.js", "S3"]],
  ["Testing", ["Jest", "React Testing Library", "Cypress", "Playwright"]],
  [
    "Tooling",
    ["Webpack", "Vite", "Turborepo", "Nx", "Docker", "Git", "Yarn", "npm"],
  ],
  ["AI & agentic", ["Claude Code", "Cursor", "MCP"]],
  ["Spoken", ["Portuguese (native)", "English (C1, fluent)"]],
];

export type TimelineGroup = { title: string; bullets: string[] };

export type TimelineItem = {
  kind: "work" | "education";
  org: string;
  role: string;
  dates: string;
  location: string;
  bullets?: string[];
  groups?: TimelineGroup[];
  open?: boolean;
};

export const timeline: TimelineItem[] = [
  {
    kind: "work",
    org: "Intellum",
    role: "Frontend / Fullstack Engineer",
    dates: "Nov. 2023 — Nov. 2026",
    location: "Remote",
    open: true,
    bullets: [
      "Worked on two products: an enterprise LMS that companies such as Google and Meta use to train customers, partners and employees, and an e-learning authoring tool.",
      "Over a year of team-wide agentic development (Cursor, then Claude Code; Copilot for PR reviews), with custom skills across the whole cycle: shaping problems into epics and user stories, planning, implementation, review and testing.",
    ],
    groups: [
      {
        title: "LMS platform · frontend",
        bullets: [
          "Built the client side of an AI course-generation flow, where admins used a chatbot to generate objectives, content and lessons, with separate bundles kept in sync in real time over sockets and polling.",
          "Upgraded Webpack from v3 to v5 in three codebases, reducing bundle sizes and fixing several vulnerabilities.",
          "Led the Storybook integration and new icon strategy, cutting the custom icon set from ~180 to ~80.",
          "Maintained the learner and admin sides of a Ruby on Rails platform through embedded React apps, including a live learner–instructor chat (later reused for the AI chatbot) and WCAG fixes.",
        ],
      },
      {
        title: "Authoring tool · fullstack",
        bullets: [
          "Built an MCP server that lets customers use the authoring tool from Claude, ChatGPT, Gemini, Microsoft Copilot and Codex, including API key header auth alongside the existing OAuth flow.",
          "Built features end to end across React, Node.js, tRPC and MongoDB, including BullMQ background jobs for uploads, course imports, exports and emails.",
        ],
      },
    ],
  },
  {
    kind: "work",
    org: "Jscrambler",
    role: "Fullstack Developer",
    dates: "Mar. 2022 — Sep. 2023",
    location: "Porto",
    bullets: [
      "Built and maintained the frontend of a security dashboard reporting client-side attacks (Magecart-style skimming, XSS, compromised third-party scripts).",
      "Took part in the codebase modernisation: incremental JS → TS migration, TanStack Query replacing generic axios calls, Storybook integration.",
      "Ran a spike on client- and server-side caching with TanStack Query and Cube.js that shipped to production, reducing repeated queries and page load times.",
      "Worked in an Agile team, taking turns as Scrum Master.",
    ],
  },
  {
    kind: "education",
    org: "EDIT. – Disruptive Digital Education",
    role: "Course in Frontend Development & Responsive Design",
    dates: "2021 — 2022",
    location: "Porto",
  },
  {
    kind: "work",
    org: "Codigree",
    role: "Frontend Developer",
    dates: "Nov. 2020 — Feb. 2022",
    location: "Porto",
    bullets: [
      "Built frontend features for a football betting platform with React, TypeScript, Redux (Redux Thunk) and CSS Modules.",
      "Developed embeddable iframe plugins with theme customization to match each host site.",
      "Built a website listing casinos around the world in React and TypeScript.",
    ],
  },
  {
    kind: "work",
    org: "Impactzero",
    role: "Programmer",
    dates: "Oct. 2019 — Feb. 2020",
    location: "Porto",
    bullets: [
      "Maintained an internal dashboard built with Angular, TypeScript and CSS Modules, while training in Java, Spring Boot and Docker.",
    ],
  },
  {
    kind: "work",
    org: "Ground Control Studios",
    role: "Frontend Developer (Internship)",
    dates: "Mar. 2019 — Jun. 2019",
    location: "Porto",
    bullets: [
      "Built the client side of a back-office app where clients uploaded and managed their inventory, using Vue, Vuex, Buefy and TypeScript.",
    ],
  },
  {
    kind: "education",
    org: "ESMAD (School of Media Arts & Design)",
    role: "Bachelor's in Web Information Systems & Technologies",
    dates: "2016 — 2019",
    location: "Vila do Conde",
    bullets: [
      "Vice-President of NeTSIW (Web Information Systems & Technologies Student's Core).",
    ],
  },
];

// Contact form delivery (Web3Forms). The access key is public by design: it
// only lets the form send to the inbox it was created for, and keeps the
// address itself out of the page. Set PUBLIC_WEB3FORMS_KEY at build time.
export const contactForm = {
  endpoint: "https://api.web3forms.com/submit",
  accessKey: import.meta.env.PUBLIC_WEB3FORMS_KEY ?? "",
};

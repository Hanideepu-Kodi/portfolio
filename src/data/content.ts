export const profile = {
  name: "Hanideepu Kodi",
  role: "Software Engineer",
  headline: "I build AI tools and automate real workflows.",
  location: "Bandar Sunway, Malaysia — open to relocation",
  email: "kodihanideepu@gmail.com",
  github: "https://github.com/Hanideepu-Kodi",
  linkedin: "https://my.linkedin.com/in/hanideepu-kodi-376942378",
};

export type CaseStudy = {
  slug: string;
  title: string;
  kicker: string;
  outcome: string;
  tech: string[];
  timeframe: string;
  summary: string;
  role: string;
  problem: string;
  decision: string;
  result: string[];
  link?: { label: string; href: string };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "kodoc",
    title: "Kodoc",
    kicker: "AI Document Cloud",
    outcome: "Documents organize and search themselves by content, not filename.",
    tech: ["Next.js", "Spring Boot", "Supabase / pgvector", "Gemini API", "Railway"],
    timeframe: "Personal project · shipped v0.1.0, Aug 2026",
    summary:
      "An AI-powered document cloud that classifies uploads, indexes them for hybrid search, and keeps the whole pipeline self-verifying.",
    role:
      "Sole engineer and agentic-build director. I rebuilt Kodoc end-to-end, directing AI coding agents (Codex, Claude Code) through three authored prompts spanning initialization, development, and deployment, rather than hand-writing every line myself.",
    problem:
      "File systems force people to remember where they put things. Kodoc should make the content itself the index — upload anything, and get it back by describing what's in it, not what it's named.",
    decision:
      "I wrote the spec, not the code: an AGENTS.md engineering contract, a DESIGN.md visual system, and reusable SKILL.md capabilities, then let agents install dependencies, run migrations, and self-verify their own work in a loop. The trade-off is less line-by-line control in exchange for a build that documents its own decisions and can be safely re-run by the next agent — or the next engineer.",
    result: [
      "Backend on Spring Boot 3.4 / Java 21 with Supabase JWT auth, nested folders, trash, versioning, and resumable uploads.",
      "Gemini-driven classification feeding pgvector hybrid search across document content.",
      "Next.js App Router frontend with an authenticated workspace, covered end-to-end by Playwright.",
      "Deployed via Docker on Railway — shipped to v0.1.0.",
    ],
  },
  {
    slug: "salesdoc",
    title: "Salesdoc",
    kicker: "Sales Operations Platform",
    outcome: "Sole engineer on a production platform used daily by 5 internal staff and 20 external telemarketers.",
    tech: ["Next.js", "Node.js", "Supabase", "n8n", "Alibaba Cloud", "Cloudflare", "GCP"],
    timeframe: "Aug 2025 – Present · Full-Stack Engineer Intern → Junior Software Engineer Intern → Tech Consultant (freelance)",
    summary:
      "A full-stack sales operations platform I designed, built, and ship end-to-end as the only engineer — plus the infrastructure migrations, security hardening, and automation underneath it.",
    role:
      "Sole engineer on app.salesdoc.co, owning the product, the infrastructure it runs on, and the automation wired into it.",
    problem:
      "A growing sales operation needed one platform to run lead generation, outreach, and campaign workflows, on infrastructure that could survive zero-downtime migrations as the team scaled.",
    decision:
      "I prioritized infrastructure correctness alongside features: migrating two production domains to Cloudflare Registrar/DNS and production hosting from GCP Cloud Run to Alibaba Cloud Function Compute with zero downtime, over patching around the old setup. That meant more up-front migration work, but it removed GCP as a dependency and cut hosting to scale-to-zero.",
    result: [
      "Zero-downtime domain and hosting migration: BIND exports to Cloudflare Registrar/DNS, GCP Cloud Run to Alibaba Cloud Function Compute behind encrypted Cloudflare-to-Alibaba HTTPS routing with keyless OIDC deploys.",
      "3+ production n8n automation workflows wired into the app for lead generation, Mailjet outreach, and Supabase status sync.",
      "2FA TOTP authentication and role-based access control securing 7,300+ qualified leads.",
      "Diagnosed and fixed an expired TLS certificate on a sibling product, then shipped a technical SEO overhaul — fixed indexing errors, stood up a dedicated GA4 property, and lifted mobile PageSpeed to 97 Performance / 100 SEO.",
    ],
  },
  {
    slug: "kodillm",
    title: "KodiLLM",
    kicker: "Desktop AI Agent Co-Pilot",
    outcome: "A Windows app that runs AI coding agents against local repos — safely, one task at a time — and reports back.",
    tech: ["Electron", "TypeScript", "React", "electron-vite", "Claude Code SDK", "Playwright"],
    timeframe: "Personal project · 2026",
    summary:
      "A desktop shell that launches repo-specific coding sessions, keeps long agent runs legible, and drafts the status report when the run is done.",
    role: "Sole engineer and designer, building the Electron shell, the agent-routing service, and the automation framework underneath it.",
    problem:
      "Running an agentic coding backend across many repos tends to scatter logs, settings, and run history across terminals. Long runs are easy to lose track of, and reporting back to a team is its own manual chore.",
    decision:
      "I split the system into a provider-agnostic model-routing service for conversational calls (OpenRouter, local Ollama, Claude CLI) kept deliberately separate from agentic coding runs, which always spawn the Claude CLI as a subprocess and stream color-coded logs back to the UI. The automation framework itself is dry-run-on-by-default and built on an AbortController-cancellable Routine interface, so every automation shares one typed, cancellable shape instead of bespoke scripts.",
    result: [
      "Electron + TypeScript + React shell with system-tray integration and auto-launch on login.",
      "Persisted run history and structured, color-coded logs per repo, with Windows toast notifications.",
      "Draft-first team-reporting pipeline — tasks typed, pasted, or extracted from a consent-gated meeting-transcript listener, reports model-drafted and never auto-sent.",
    ],
  },
];

export const pipelineStages = [
  {
    label: "Upload",
    detail: "Resumable uploads land in a nested, versioned folder structure — trash and restore included, not bolted on.",
  },
  {
    label: "Classification",
    detail: "The Gemini API reads each document's content and assigns it a type and topic, no filename required.",
  },
  {
    label: "Indexing",
    detail: "Content is embedded into pgvector alongside its metadata, ready for both keyword and semantic lookups.",
  },
  {
    label: "Search",
    detail: "Hybrid search blends vector similarity with keyword match, so a vague description still finds the right file.",
  },
];

export type Project = {
  name: string;
  description: string;
  tech: string[];
  href?: string;
  timeframe: string;
};

export const moreProjects: Project[] = [
  {
    name: "KodiSnap",
    description:
      "An Android camera app that overlays a semi-transparent reference photo on the live viewfinder, with full-sensor-resolution capture and on-device ML Kit segmentation.",
    tech: ["Flutter", "Dart", "ML Kit", "Android"],
    timeframe: "Sep 2026 · Phase 1 shipped",
    href: "https://github.com/Hanideepu-Kodi/KodiSnap",
  },
  {
    name: "Soundboard",
    description:
      "A full-stack social soundboard — upload meme sound effects, curate public or private playlists, follow other creators.",
    tech: ["Next.js", "Spring Boot", "Supabase", "Mailjet"],
    timeframe: "Mid 2025",
    href: "https://github.com/Hanideepu-Kodi/BAN-SoundBoard-FE",
  },
  {
    name: "Ponytail OmniRouter",
    description: "A separate desktop AI test-agent project exploring model routing outside of KodiLLM.",
    tech: ["Electron", "TypeScript"],
    timeframe: "2026",
    href: "https://github.com/Hanideepu-Kodi/ponytail-omni-router",
  },
  {
    name: "NutriTrack",
    description: "An Android nutrition tracker with a Gemini-powered coaching screen and a clinician-secured admin panel.",
    tech: ["Kotlin", "Jetpack Compose", "Room", "Gemini API"],
    timeframe: "May 2025",
  },
  {
    name: "Respiratory Infection Predictor",
    description: "A 4-person team project predicting county-level asthma prevalence from environmental data via logistic regression.",
    tech: ["Python", "FastAPI", "scikit-learn", "React"],
    timeframe: "2025",
  },
  {
    name: "Java ASCII Souls",
    description: "A terminal RPG built in pure Java — combat, progression, and dialogue systems, as a solo deep dive into OOP.",
    tech: ["Java"],
    timeframe: "Late 2023",
  },
];

export const skillNodes = [
  { id: "systems", label: "Systems Design", x: 18, y: 24 },
  { id: "agents", label: "AI Coding Agents", x: 47, y: 6 },
  { id: "fullstack", label: "Full-Stack Web", x: 77, y: 21 },
  { id: "cloud", label: "Cloud & Infra", x: 85, y: 58 },
  { id: "automation", label: "Workflow Automation", x: 55, y: 76 },
] as const;

export const floatingNode = { id: "mobile", label: "Mobile Apps", x: 14, y: 64 };

export const introPills = ["Ship end to end", "Direct AI agents", "Own production"];

export const salesDrStats = [
  { value: "7,300+", label: "Qualified leads secured" },
  { value: "5 + 20", label: "Internal staff & telemarketers served" },
  { value: "100%", label: "Uptime through migration" },
];

export const salesDrAggregate = [
  { value: "3+", label: "Production n8n workflows" },
  { value: "2", label: "Zero-downtime infra migrations" },
  { value: "97 / 100", label: "Mobile PageSpeed / SEO" },
  { value: "158", label: "Passing tests on launch" },
];

export const education = {
  school: "Monash University Malaysia",
  location: "Bandar Sunway, Selangor, Malaysia",
  degree: "Bachelor of Software Engineering (Honours)",
  dates: "2022 – Nov 2026",
  detail: "QS World University Ranking #31 · CGPA 3.58 / 4.0 — Data Structures & Algorithms, OOD, Databases, Computer Networks, Data Science.",
};

export const PERSON = {
  name: "Akhil Abhilash K",
  firstName: "Akhil",
  lastName: "Abhilash K",
  roles: ["Software Development Engineer", "Python Backend Engineer", "AI Engineer"],
  title: "Founding Engineer & Head of AI",
  company: "Wexa AI",
  location: "Hyderabad, India",
  timezone: "Asia/Kolkata",
  email: "akhilkella17@gmail.com",
  phone: "+91 82474 35669",
  github: "https://github.com/AkhilAbhilashKella1711",
  githubOrg: "https://github.com/AstraKratos",
  linkedin: "https://www.linkedin.com/in/kella-akhil-abhilash/",
  /** Served from public/ — the repo IS the site, so the PDF ships with the deploy
   *  and downloads from the portfolio's own domain rather than a GitHub URL. */
  resume: "/akhil-abhilash-k-resume.pdf",
  tagline: "I build the systems that let AI agents actually do the work.",
  summary:
    "Software Development Engineer with 3+ years designing, building and scaling Python backend systems, FastAPI services, microservices and AI-driven automation platforms — from LLM orchestration and hybrid Graph + Vector RAG to multi-agent workflows running in production.",
};

export const ACT_I = {
  index: "01",
  kicker: "Act I",
  title: "The Engineer",
  blurb: "Backend architecture, agentic AI and the infrastructure underneath it.",
};

export const ACT_II = {
  index: "02",
  kicker: "Act II",
  title: "The Builder",
  blurb: "Products shipped end to end — from a weekend prototype to Product Hunt.",
};

export const MANIFESTO = [
  "Most AI demos fall apart the moment they meet production.",
  "My work lives in that gap — turning proofs of concept into systems that hold: graph-modelled context, guarded tool calls, observable agent runs, and backends that stay fast when the workflow gets messy.",
];

export const STATS = [
  { value: 3, suffix: "+", label: "Years building backends", sub: "Python · FastAPI · microservices" },
  { value: 8, suffix: "", label: "Engineers led as Head of AI", sub: "Cross-functional Team AI at Wexa" },
  { value: 25, suffix: "%", label: "Scalability & performance lift", sub: "LLM workflow + service optimisation" },
  { value: 1, suffix: "", label: "IEEE publication", sub: "Accessibility HCI research" },
];

export type Experience = {
  company: string;
  logo: string;
  /** File under /public/logos. Falls back to the monogram if it 404s. */
  logoSrc?: string;
  /** A one-colour mark (white artwork): inverted in the light theme. */
  logoMono?: boolean;
  logoKind: "monogram" | "brand";
  brandId?: string;
  role: string;
  location: string;
  period: string;
  start: string;
  end: string;
  accent: string;
  summary: string;
  highlights: string[];
  stack: string[];
};

export const EXPERIENCE: Experience[] = [
  {
    company: "Wexa AI",
    logo: "W",
    logoSrc: "/logos/wexa-ai.png",
    logoMono: true,
    logoKind: "monogram",
    role: "SDE I · Founding Engineer · Head of AI",
    location: "Hyderabad, India",
    period: "Jan 2024 — Present",
    start: "2024",
    end: "Now",
    accent: "var(--accent-1)",
    summary:
      "Founding engineer on an AI agentic automation platform. Owns backend architecture and every generative-AI capability that ships across the product portfolio, and leads a cross-functional team of 8 as Head of AI.",
    highlights: [
      "Architected a master connector framework for intent-based tool and action execution — AI workflows select and run connector actions dynamically from user intent.",
      "Built a prompt-driven coworker generator that produces configured AI coworkers and end-to-end automation flows from minimal input, collapsing manual workflow setup.",
      "Integrated hybrid retrieval with Vector RAG + Graph RAG for relationship-aware reasoning, document grounding and measurably better factual accuracy.",
      "Designed graph database models for workflow dependencies, knowledge relationships, contextual memory and structured reasoning pipelines.",
      "Developed orchestration for proactive and reactive agents — coworkers that respond to requests or fire actions themselves from context, events and workflow state.",
      "Added guardrails around action selection, prompt-driven decisioning, connector execution and failure handling to make automation reliable.",
      "Lifted product scalability and performance by 25% via LLM workflow optimisation, microservice work and architecture decisions.",
      "Improved production stability and debugging workflows with Grafana and Langfuse observability.",
    ],
    stack: ["python", "fastapi", "mongodb", "neo4j", "docker", "kubernetes", "aws", "grafana", "anthropic", "openai"],
  },
  {
    company: "Revidd",
    logo: "R",
    logoSrc: "/logos/revidd.png",
    logoKind: "monogram",
    role: "Software Engineer Trainee",
    location: "Visakhapatnam, India",
    period: "Jun 2022 — Apr 2023",
    start: "2022",
    end: "2023",
    accent: "var(--accent-2)",
    summary:
      "Frontend and infrastructure work on a custom video-calling product — building the interface, then going a layer down into the clusters and Linux boxes keeping it up.",
    highlights: [
      "Built a feature-rich video-calling interface in React.js with clear navigation and real-time interaction flows.",
      "Worked hands-on with Elasticsearch and Kibana clusters, remote infrastructure management and system monitoring.",
      "Developed a working understanding of networking fundamentals, remote Linux environments and distributed systems troubleshooting.",
    ],
    stack: ["react", "javascript", "elasticsearch", "kibana", "linux", "nginx"],
  },
];

export type Project = {
  id: string;
  index: string;
  name: string;
  kind: string;
  year: string;
  status: string;
  blurb: string;
  detail: string;
  bullets: string[];
  stack: string[];
  accent: string;
  href?: string;
  hrefLabel?: string;
};

export const PROJECTS: Project[] = [
  {
    id: "codemesh",
    index: "01",
    name: "CodeMesh",
    kind: "Developer tool · Founding engineer",
    year: "2026",
    status: "Live",
    blurb: "Turns a code repository into a queryable knowledge graph so AI agents stop burning tokens reading files.",
    detail:
      "A CLI, MCP server and web UI that ingest a repo into an ontology-aware graph. Agents query relationships instead of grepping the filesystem — the same answer for a fraction of the context window.",
    bullets: [
      "Repo → ontology → graph ingestion pipeline with an incremental queue",
      "MCP server so Claude Code, Cursor and Codex query the graph natively",
      "Benchmarked against filesystem-based agent retrieval on token cost and answer quality",
      "Full deployment story: containers, runbooks, Slack notifications, prod monitoring",
    ],
    stack: ["python", "fastapi", "neo4j", "mongodb", "docker", "kubernetes", "nextjs", "anthropic"],
    accent: "var(--accent-1)",
    href: "https://codemesh.cloud",
    hrefLabel: "codemesh.cloud",
  },
  {
    id: "tether",
    index: "02",
    name: "Tether",
    kind: "Open source · AstraKratos",
    year: "2026",
    status: "Open source",
    blurb: "Mirror your local AI coding sessions to a web UI — watch them, answer their prompts, steer them from anywhere.",
    detail:
      "Claude Code, Cursor and Codex sessions streamed to the browser, end-to-end encrypted. Approve a tool call from your phone while the run continues on your desk.",
    bullets: [
      "End-to-end encrypted session mirroring between local agent and browser",
      "Two-way control — answer prompts and redirect a run remotely",
      "Works across Claude Code, Cursor and Codex sessions",
    ],
    stack: ["javascript", "nextjs", "docker", "vercel"],
    accent: "var(--accent-2)",
    href: "https://github.com/AstraKratos/tether",
    hrefLabel: "github.com/AstraKratos/tether",
  },
  {
    id: "pulse",
    index: "03",
    name: "Pulse",
    kind: "Product · Hackathon winner",
    year: "2025",
    status: "Shipped",
    blurb: "An autonomous AI product manager that runs project coordination, stakeholder comms and delivery tracking.",
    detail:
      "Won Wexa AI's internal product innovation hackathon, then shipped. Pulse holds voice conversations with the team, finds blockers, and drives Jira until they clear.",
    bullets: [
      "Voice-based agents that collect updates, surface blockers and keep stakeholders aligned",
      "Autonomous workflows that create, update, prioritise and manage Jira tickets",
      "A conversational Jira interface — query projects and generate summaries in natural language",
      "Launched publicly on Product Hunt, drawing hundreds of early users",
    ],
    stack: ["python", "fastapi", "jira", "slack", "producthunt", "openai"],
    accent: "var(--accent-3)",
  },
  {
    id: "cursor-control",
    index: "04",
    name: "Cursor Control for Paralyzed Individuals",
    kind: "Research · IEEE publication",
    year: "2023",
    status: "Published",
    blurb: "Facial-landmark cursor control and speech-to-text, so a computer can be driven by gaze and gesture alone.",
    detail:
      "A deep-learning HCI system: real-time eye and face detection turns gaze direction and facial gestures into cursor movement and clicks, with speech-to-text layered on for input.",
    bullets: [
      "Real-time eye and face detection with OpenCV driving cursor movement and click events",
      "Facial-landmark gesture vocabulary mapped to pointer actions",
      "Integrated speech-to-text for accessible text entry",
    ],
    stack: ["python", "opencv", "pytorch", "ieee"],
    accent: "var(--accent-2)",
  },
  {
    id: "attendance",
    index: "05",
    name: "Smart Attendance System",
    kind: "Computer vision",
    year: "2022",
    status: "Archived",
    blurb: "Facial recognition with YOLO that marks a 60–70 person classroom present, automatically, into a spreadsheet.",
    detail:
      "A single camera pass over a lecture hall, recognised faces resolved against a roster, attendance written straight to a sheet — no roll call.",
    bullets: [
      "YOLO-based detection tuned for dense, small-face classroom frames",
      "Recognises 60–70 members in a single pass",
      "Writes attendance directly to an Excel sheet",
    ],
    stack: ["python", "opencv", "pytorch"],
    accent: "var(--accent-1)",
    href: "https://github.com/AkhilAbhilashKella1711/Smart-Attendance-System-using-yolo",
    hrefLabel: "View on GitHub",
  },
];

/** `key` marks a daily driver — rendered with the gradient ring. */
export type StackItem = { id?: string; label: string; key?: boolean };
export type StackGroup = { name: string; note: string; items: StackItem[] };

export const STACK: StackGroup[] = [
  {
    name: "Languages & Interfaces",
    note: "What I write in",
    items: [
      { id: "python", label: "Python", key: true },
      { id: "cplusplus", label: "C++" },
      { id: "typescript", label: "TypeScript" },
      { id: "javascript", label: "JavaScript" },
      { id: "react", label: "React" },
      { id: "nextjs", label: "Next.js" },
      { id: "tailwind", label: "Tailwind" },
    ],
  },
  {
    name: "Backend & Services",
    note: "APIs, workers, microservices",
    items: [
      { id: "fastapi", label: "FastAPI", key: true },
      { id: "pydantic", label: "Pydantic" },
      { id: "temporal", label: "Temporal" },
      { id: "celery", label: "Celery" },
      { id: "kafka", label: "Kafka" },
      { id: "nginx", label: "Nginx" },
      { id: "graphql", label: "GraphQL" },
      { id: "swagger", label: "OpenAPI" },
    ],
  },
  {
    name: "Generative AI",
    note: "Orchestration, retrieval, guardrails",
    items: [
      { id: "openai", label: "OpenAI", key: true },
      { id: "anthropic", label: "Anthropic", key: true },
      { id: "gemini", label: "Gemini" },
      { id: "mistral", label: "Mistral" },
      { id: "openrouter", label: "OpenRouter" },
      { id: "huggingface", label: "Transformers" },
      { id: "ollama", label: "Ollama" },
      { id: "langchain", label: "LangChain", key: true },
      { label: "LlamaIndex" },
      { label: "LiteLLM" },
      { label: "Groq" },
      { label: "Bedrock" },
      { label: "MCP", key: true },
      { id: "pytorch", label: "PyTorch" },
      { id: "opencv", label: "OpenCV" },
    ],
  },
  {
    name: "Data & Storage",
    note: "Relational, document, graph, vector",
    items: [
      { id: "mongodb", label: "MongoDB", key: true },
      { id: "postgresql", label: "PostgreSQL" },
      { id: "neo4j", label: "Neo4j", key: true },
      { id: "qdrant", label: "Qdrant" },
      { id: "redis", label: "Redis" },
      { id: "elasticsearch", label: "Elasticsearch" },
      { id: "kibana", label: "Kibana" },
      { id: "minio", label: "MinIO" },
    ],
  },
  {
    name: "Cloud & Observability",
    note: "Ship it, then watch it",
    items: [
      { id: "docker", label: "Docker", key: true },
      { id: "kubernetes", label: "Kubernetes" },
      { id: "aws", label: "AWS" },
      { id: "azure", label: "Azure" },
      { id: "linux", label: "Linux" },
      { id: "git", label: "Git" },
      { id: "github", label: "GitHub" },
      { id: "grafana", label: "Grafana" },
      { label: "Langfuse", key: true },
      { id: "airflow", label: "Airflow" },
      { id: "sentry", label: "Sentry" },
      { id: "vercel", label: "Vercel" },
    ],
  },
];

export const TICKER = [
  "python", "fastapi", "anthropic", "openai", "neo4j", "kubernetes", "mongodb", "docker",
  "langchain", "gemini", "redis", "aws", "pytorch", "qdrant", "grafana", "typescript",
  "react", "temporal", "kafka", "postgresql", "huggingface", "linux",
];

export type Award = {
  year: string;
  /** Short lowercase category shown above the title in the list. */
  kind: string;
  title: string;
  /** Longer heading for the detail pane, when the list title is a short label. */
  fullTitle?: string;
  org: string;
  /** One line in the list. */
  detail: string;
  /** The pane body. */
  long: string;
  bullets: string[];
  note?: string;
  brandId?: string;
  logoSrc?: string;
  logoMono?: boolean;
};

export const AWARDS: Award[] = [
  {
    year: "2025",
    kind: "hackathon · winner",
    title: "Winner — Product Innovation Hackathon",
    org: "Wexa AI",
    logoSrc: "/logos/wexa-ai.png",
    logoMono: true,
    detail: "Built Pulse, an autonomous AI product manager, and took it from demo to public launch.",
    long:
      "Pulse is an autonomous AI product manager. It won Wexa AI's internal product innovation hackathon — and rather than stopping at the demo, I took it to a public Product Hunt launch, where it picked up hundreds of early users.",
    bullets: [
      "Autonomous AI product manager",
      "Won Wexa AI's internal product hackathon",
      "Carried past the demo into a public launch",
      "Hundreds of early users on Product Hunt",
    ],
    brandId: "producthunt",
  },
  {
    year: "2023",
    kind: "publication",
    title: "IEEE Publication",
    fullTitle:
      "Facial Landmark-Based Cursor Control and Speech-to-Text System for Paralyzed Individuals",
    org: "IEEE",
    logoSrc: "/logos/ieee.png",
    detail:
      "Facial Landmark-Based Cursor Control and Speech-to-Text System for Paralyzed Individuals.",
    long:
      "A human–computer interaction system built for people who cannot use their hands: eye-gaze tracking and facial landmarks drive the cursor, OpenCV handles real-time eye and face detection, facial movement becomes cursor motion and click events, and integrated speech-to-text completes the loop.",
    bullets: [
      "Eye-gaze tracking drives the cursor",
      "OpenCV for real-time eye and face detection",
      "Facial movement becomes motion and clicks",
      "Integrated speech-to-text closes the loop",
    ],
    note: "Accessibility research, carried out during B.Tech at GMR Institute of Technology.",
    brandId: "ieee",
  },
  {
    year: "2022",
    kind: "hackathon · finalist",
    title: "Smart India Hackathon Finalist",
    org: "IIT Kanpur",
    logoSrc: "/logos/sih.png",
    detail: "Finalist among thousands of teams with an intelligent transportation system.",
    long:
      "An intelligent transportation system that detects overloaded vehicles on the road, paired with an energy-generating speed breaker that converts the kinetic energy of passing vehicles into electricity. It reached the national finals of Smart India Hackathon 2022 among thousands of competing teams.",
    bullets: [
      "Detects overloaded vehicles in live traffic",
      "Energy-generating speed breaker",
      "Vehicle kinetic energy becomes electricity",
      "National finals, among thousands of teams",
    ],
  },
];

export const EDUCATION = {
  degree: "B.Tech, Computer Science and Engineering",
  school: "GMR Institute of Technology",
  logo: "G",
  location: "Srikakulam, India",
  period: "2019 — 2023",
  score: "CGPA 8.64 / 10",
};

export type SlideId =
  | "intro" | "signal" | "approach" | "experience"
  | "systems" | "work" | "stack" | "recognition" | "contact";

export const NAV: { id: SlideId; label: string; index: string }[] = [
  { id: "intro",       label: "Intro",       index: "01" },
  { id: "signal",      label: "Signal",      index: "02" },
  { id: "approach",    label: "Approach",    index: "03" },
  { id: "experience",  label: "Experience",  index: "04" },
  { id: "systems",     label: "Systems",     index: "05" },
  { id: "work",        label: "Work",        index: "06" },
  { id: "stack",       label: "Stack",       index: "07" },
  { id: "recognition", label: "Recognition", index: "08" },
  { id: "contact",     label: "Contact",     index: "09" },
];


/* ------------------------------------------------------------------
   The eight systems built at Wexa AI — one per card on the Systems slide,
   and the shape of the pipeline the planets are named after.
   ------------------------------------------------------------------ */
export type System = { no: string; kind: string; title: string; body: string; tail: string };

export const SYSTEMS: System[] = [
  {
    no: "01", kind: "connector", title: "Master connector framework",
    body: "Intent-based tool and action execution. AI workflows select and run connector actions dynamically from user intent, instead of an integration hard-wired per use case.",
    tail: "the piece that makes agents useful",
  },
  {
    no: "02", kind: "generator", title: "Prompt-driven coworker generator",
    body: "Turns minimal user input into a configured AI coworker plus an end-to-end automation process flow, collapsing manual workflow setup.",
    tail: "minutes, not a config session",
  },
  {
    no: "03", kind: "retrieval", title: "Hybrid Vector + Graph RAG",
    body: "Two retrieval modes behind one pipeline: semantic recall for context, graph traversal for relationship-aware reasoning, document grounding and factual accuracy.",
    tail: "grounding fails differently in each",
  },
  {
    no: "04", kind: "data model", title: "Graph data models",
    body: "Workflow dependencies, knowledge relationships, contextual memory and structured reasoning — traversals connecting users, orgs, documents, connectors, tasks and workflow nodes.",
    tail: "relationships as first-class data",
  },
  {
    no: "05", kind: "orchestration", title: "Proactive & reactive orchestration",
    body: "Orchestration logic letting AI coworkers either answer a user request or fire on their own, driven by context, events and workflow state.",
    tail: "an agent that waits, and one that acts",
  },
  {
    no: "06", kind: "guardrail", title: "LLM guardrails",
    body: "Constraints around action selection, prompt-driven decisioning, connector execution and failure handling — automation that degrades predictably rather than failing loudly.",
    tail: "degrade, don't detonate",
  },
  {
    no: "07", kind: "compiler", title: "Goal → executable workflow",
    body: "Backend systems that convert stated business goals into runnable AI workflows, combining LLM reasoning, ontology-driven context and graph-modelled process steps.",
    tail: "a sentence becomes a pipeline",
  },
  {
    no: "08", kind: "observability", title: "Observability & stability",
    body: "Grafana and Langfuse instrumentation for workflow debugging and performance — part of the work behind a 25% scalability and performance improvement.",
    tail: "you cannot fix what you cannot see",
  },
];

/* ------------------------------------------------------------------
   The system: one world per slide. Slide 0 (intro) is the wide shot,
   so PLANETS[i] belongs to NAV[i + 1].
   ------------------------------------------------------------------ */
export type PlanetSpec = {
  orbit: number;      // orbital radius
  radius: number;     // body radius
  a: string;          // lit hue
  b: string;          // shadow hue
  speed: number;      // radians/sec
  phase: number;
  spin: number;
  moons?: number;
  ring?: { inner: number; outer: number; tilt: number };
};

export const PLANETS: PlanetSpec[] = [
  { orbit: 3.6,  radius: 0.42, a: "#8B7BFF", b: "#2E2390", speed: 0.110, phase: 0.4, spin: 0.6,  moons: 1 },
  { orbit: 4.9,  radius: 0.56, a: "#5EE2D0", b: "#0E5F58", speed: 0.085, phase: 2.1, spin: 0.45 },
  { orbit: 6.3,  radius: 0.72, a: "#A6CCFF", b: "#3946B8", speed: 0.068, phase: 3.9, spin: 0.5,
    ring: { inner: 1.35, outer: 1.95, tilt: 0.55 } },
  { orbit: 8.0,  radius: 0.98, a: "#FFB86B", b: "#8F3A20", speed: 0.052, phase: 5.3, spin: 0.9,  moons: 2 },
  { orbit: 9.7,  radius: 0.62, a: "#6FE7B4", b: "#155C4A", speed: 0.043, phase: 0.9, spin: 0.4,
    ring: { inner: 1.3, outer: 1.7, tilt: 1.1 } },
  { orbit: 11.3, radius: 0.52, a: "#C3C0E0", b: "#3C3868", speed: 0.036, phase: 2.8, spin: 0.7 },
  { orbit: 12.9, radius: 0.46, a: "#FF8FC8", b: "#6E2360", speed: 0.030, phase: 4.6, spin: 0.55, moons: 1 },
  { orbit: 14.6, radius: 0.68, a: "#EEF4FF", b: "#5A72B8", speed: 0.025, phase: 1.6, spin: 0.35,
    ring: { inner: 1.25, outer: 1.5, tilt: 0.3 } },
];

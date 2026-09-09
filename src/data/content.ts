import live from "./live.json";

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

/**
 * The Signal slide. Each card names a system, says what is unusual about how it
 * was built, and then gives the figure that shows it worked — a count on its own
 * is not an achievement, and an achievement with nothing behind it is a claim.
 *
 * `value` takes a word where no number tells the story; a number animates up.
 */
export type Stat = {
  value: number | string;
  suffix?: string;
  /** What the figure measures, set beside it — a bare number says nothing. */
  unit: string;
  /** What was built. */
  label: string;
  /** The part that is not obvious. */
  tech: string;
  /** How you could check it. */
  sub: string;
};

export const STATS: Stat[] = [
  {
    value: 95,
    suffix: "%",
    unit: "fewer tokens",
    label: "CodeMesh — a code graph agents query over MCP",
    tech: "Tree-sitter parse into symbols and call edges, re-parsed incrementally against Blake3 content manifests",
    sub: "For the same answer · measured across a public repo",
  },
  {
    value: 8,
    unit: "systems in production",
    label: "Production systems on Wexa AI's agentic platform",
    tech: "Intent-based connector framework, prompt-driven coworker generator, hybrid Graph + Vector RAG, guarded action selection",
    sub: "Founding engineer · running in production · Head of AI",
  },
  {
    value: "E2E",
    unit: "encrypted, end to end",
    label: "Tether — encrypted mirroring of live agent sessions",
    tech: "Your password never reaches the relay; Ed25519 device keys; a server that holds ciphertext and can open none of it",
    sub: "Open source · one runtime dependency, and no build step",
  },
  {
    value: 70,
    suffix: "%",
    unit: "triaged at zero model cost",
    label: "Matrix — a morning brief built from your own inbox",
    tech: "People ranked by median reply latency in pure SQL, so the ranking is deterministic, instant and explainable",
    sub: "The model is reserved for the genuinely ambiguous cases",
  },
];

/**
 * The bare numbers, under the cards. Two are re-fetched from Open VSX and npm
 * before every build (see scripts/fetch-live.mjs); the rest are fixed facts.
 */
export const COUNTS: { value: string; label: string }[] = [
  { value: "3+", label: "Years building backends" },
  { value: live.codemeshExtensionDownloads.toLocaleString("en-US"), label: "CodeMesh editor installs" },
  { value: live.tetherdNpmDownloads.toLocaleString("en-US"), label: "Tether installs from npm" },
  { value: "115", label: "Tests that need no network" },
  { value: "4", label: "LLM providers routed" },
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
    stack: ["python", "fastapi", "langchain", "mongodb", "neo4j", "redis", "docker", "kubernetes", "aws", "grafana", "anthropic", "openai"],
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
      "Tree-sitter parses the repo into a graph of symbols, call edges and imports, served to agents over MCP. They query relationships instead of grepping the filesystem — the same answer for a fraction of the context window. Ships as a CLI and an editor extension.",
    bullets: [
      "Tree-sitter parse into a symbol and call-edge graph, re-parsed incrementally against Blake3 content manifests",
      "MCP server so Claude Code, Cursor, Codex and VS Code query the graph natively",
      "Published benchmark: 98 questions, 25.3M → 1.2M tokens and $23.67 → $1.65, at 76.5% fully correct",
      "Ships as an npm CLI with per-platform binaries and an editor extension; OAuth 2.1 + PKCE, read-only by construction",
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
      "Claude Code, Cursor and Codex sessions streamed to the browser, end to end encrypted. Approve a tool call from your phone while the run continues on your desk. The relay in the middle is deliberately blind — it stores ciphertext and routing metadata, and can open neither.",
    bullets: [
      "Your password never reaches the server: the browser derives an auth hash to send and a wrap key it keeps, and the wrap key seals the account key into a blob the relay stores but cannot open",
      "Ed25519 device keys authenticate machines independently of browser sessions, so signing out of a tab never disconnects a machine",
      "A daemon with zero third-party dependencies; one for the whole project, and no build step in the web client",
      "Installs across launchd, systemd user units and Task Scheduler; published to npm as @astrakratos/tetherd",
    ],
    stack: ["javascript", "linux", "github"],
    accent: "var(--accent-2)",
    href: "https://github.com/AstraKratos/tether",
    hrefLabel: "github.com/AstraKratos/tether",
  },
  {
    id: "matrix",
    index: "03",
    name: "Matrix",
    kind: "Open source · AstraKratos",
    year: "2026",
    status: "In development",
    blurb: "A personal secretary built from your own digital footprint — Gmail, Calendar and Slack in; a morning brief, a priority queue and reply drafts out.",
    detail:
      "The ranking is the whole idea. How fast you have historically replied to someone is the strongest available measure of who matters to you, and it comes free from timestamps — so no model is involved in deciding who is important. The models only run where the answer is genuinely ambiguous.",
    bullets: [
      "People graph in pure SQL: median reply latency per contact, scored 0–100, no model in the loop",
      "Three-stage cascade — rules drop ~70% of mail, a transparent weighted score next, an LLM only on the ambiguous middle band",
      "Provider router across Groq, Gemini, Cerebras and OpenRouter, picked per task on reliability, schema compliance and latency",
      "PII redacted to stable placeholders before any cloud call; 115 tests that run with no network and a mock-LLM path",
    ],
    stack: ["typescript", "postgresql", "gemini", "openrouter"],
    accent: "var(--accent-2)",
    href: "https://github.com/AstraKratos/matrix",
    hrefLabel: "github.com/AstraKratos/matrix",
  },
  {
    id: "pulse",
    index: "04",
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
    id: "voice-agent",
    index: "05",
    name: "Realtime Voice Calling Agent",
    kind: "Prototype · Voice AI",
    year: "2025",
    status: "Prototype",
    blurb: "AI phone calls in both directions — Twilio carries the audio, the model holds the conversation.",
    detail:
      "Twilio Media Streams bridged straight to the OpenAI Realtime API: speech to speech, with no transcribe → think → synthesise chain in between. Every hop in that chain is latency a caller can hear, so there are no hops.",
    bullets: [
      "Twilio Media Streams bridged to the OpenAI Realtime API over WebSockets",
      "Speech-to-speech rather than a chained STT → LLM → TTS pipeline, chosen for call latency",
      "Concurrent call state with live transcripts and expiry, steered per call by a plain-text brief",
      "In-call actions — end, transfer — driven by model function calling",
    ],
    stack: ["python", "openai"],
    accent: "var(--accent-3)",
    href: "https://github.com/AkhilAbhilashKella1711/Pipecat-AI-Voice-Calling-App",
    hrefLabel: "View on GitHub",
  },
  {
    id: "cursor-control",
    index: "06",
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
    href: "https://ieeexplore.ieee.org/document/10104936/",
    hrefLabel: "Read on IEEE Xplore",
  },
  {
    id: "attendance",
    index: "07",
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
  href?: string;
  hrefLabel?: string;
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
    note: "ICSCDS 2023, Erode, pp. 849–856 · DOI 10.1109/ICSCDS56580.2023.10104936. Accessibility research, carried out during B.Tech at GMR Institute of Technology.",
    href: "https://ieeexplore.ieee.org/document/10104936/",
    hrefLabel: "IEEE Xplore",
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
   The car: one framing of the BMW per slide, index-aligned with NAV —
   CAR_FOCUS[i] belongs to NAV[i]. `az` sweeps a full, even circle across
   the 9 slides (0.785 rad — 45° — per step, so it never reverses and
   never covers more ground between two adjacent slides than the last
   step did); 1.5 rad reads as a front three-quarter view of this model,
   so the sweep bookends on the front at the intro and again at Contact.
   `bias` nudges the look-at point toward a region of the car — cabin,
   a wheel — that a pure azimuth/elevation orbit around the geometric
   centre wouldn't reliably frame on its own; it's a fraction of the
   car's own half-extents, in world space (x: side, y: up, z: length).
   The car itself is never altered: it renders exactly as the asset
   ships it, and only the camera moves.
   ------------------------------------------------------------------ */
export type CarFocus = {
  az: number;          // azimuth around the car, radians
  el: number;           // elevation angle, radians
  distFactor: number;   // camera distance, as a multiple of the car's half-length
  bias?: { x?: number; y?: number; z?: number };
  /**
   * Vertical field of view in degrees, defaulting to the deck's usual 32.
   * The two shots taken from inside the cabin widen it: at 32° a camera
   * sitting where a head would sit is pressed right up against the wheel,
   * the way a telephoto lens is useless in a small room.
   */
  fov?: number;
};

export const CAR_FOCUS: CarFocus[] = [
  { az: 0.70, el: 0.26, distFactor: 3.30 }, // intro — front three-quarter, from the left
  { az: 1.40, el: 0.16, distFactor: 3.05 }, // signal — left side
  { az: 3.14, el: 0.08, distFactor: 0.32, fov: 65, bias: { x: 0.35, y: 0.21, z: 0.32 } }, // approach — inside, driver's seat at the wheel
  { az: 1.40, el: 0.10, distFactor: 1.30, bias: { y: -0.55, z: 0.62 } }, // experience — tyres
  { az: 4.20, el: 0.16, distFactor: 3.05 }, // systems — right side
  { az: 4.20, el: 1.30, distFactor: 2.70 }, // work — top down
  { az: 5.50, el: 0.52, distFactor: 2.20, bias: { z: 0.34 } }, // stack — down over the hood
  { az: 2.80, el: 0.20, distFactor: 2.20, bias: { z: -0.28 } }, // recognition — boot, head on at the rear
  { az: 3.14, el: 0.06, distFactor: 0.48, fov: 62, bias: { y: 0.16, z: 0.30 } }, // contact — inside, from the back seat forward
];

/**
 * Every word and figure on the page. The sections are dumb renderers over
 * this file, so copy changes never mean touching a component.
 */

export type Xp = {
  co: string; mark: string; role: string; loc: string; period: string;
  summary: string; stack: string[]; hl: string[];
};
export type Project = {
  n: string; name: string; kind: string; year: string; status: string;
  blurb: string; detail: string; bullets: string[]; stack: string[];
  href?: string; hrefLabel?: string;
};
export type Group = [string, string, Array<[string | null, string]>];
export type Figure = [number, string, string, string];
export type Award = [string, string, string, string, string | null];
export type Link = [string, string, string, string];
export type NavItem = [string, string];

export const NAV: NavItem[] = [["hero","Index"],["about","About"],["inside","Inside"],["experience","Experience"],["stack","Stack"],["work","Work"],["recognition","Recognition"],["contact","Contact"]];

export const FIGURES: Figure[] = [
  [3,"+","Years building backends","Python · FastAPI · microservices"],
  [8,"","Engineers led as Head of AI","Cross-functional Team AI at Wexa"],
  [25,"%","Scalability & performance lift","LLM workflow + service optimisation"],
  [1,"","IEEE publication","Accessibility HCI research"]
];

export const XP: Xp[] = [
  {co:"Wexa AI",mark:"W",role:"SDE I · Founding Engineer · Head of AI",loc:"Hyderabad, India",period:"Jan 2024 — Present",
   summary:"Founding engineer on an AI agentic automation platform. Owns backend architecture and every generative-AI capability that ships across the product portfolio, and leads a cross-functional team of eight as Head of AI.",
   stack:["python","fastapi","mongodb","neo4j","docker","kubernetes","aws","grafana","anthropic","openai"],
   hl:["Architected a master connector framework for intent-based tool and action execution — AI workflows select and run connector actions dynamically from user intent.",
       "Built a prompt-driven coworker generator that produces configured AI coworkers and end-to-end automation flows from minimal input, collapsing manual workflow setup.",
       "Integrated hybrid retrieval with Vector RAG + Graph RAG for relationship-aware reasoning, document grounding and measurably better factual accuracy.",
       "Designed graph database models for workflow dependencies, knowledge relationships, contextual memory and structured reasoning pipelines.",
       "Developed orchestration for proactive and reactive agents — coworkers that respond to requests or fire actions themselves from context, events and workflow state.",
       "Added guardrails around action selection, prompt-driven decisioning, connector execution and failure handling to make automation reliable.",
       "Lifted product scalability and performance by 25% via LLM workflow optimisation, microservice work and architecture decisions.",
       "Improved production stability and debugging workflows with Grafana and Langfuse observability."]},
  {co:"Revidd",mark:"R",role:"Software Engineer Trainee",loc:"Visakhapatnam, India",period:"Jun 2022 — Apr 2023",
   summary:"Frontend and infrastructure work on a custom video-calling product — building the interface, then going a layer down into the clusters and Linux boxes keeping it up.",
   stack:["react","javascript","elasticsearch","kibana","linux","nginx"],
   hl:["Built a feature-rich video-calling interface in React.js with clear navigation and real-time interaction flows.",
       "Worked hands-on with Elasticsearch and Kibana clusters, remote infrastructure management and system monitoring.",
       "Developed a working understanding of networking fundamentals, remote Linux environments and distributed systems troubleshooting."]}
];

export const GROUPS: Group[] = [
  ["Languages & interfaces","What I write in",[["python","Python"],["cplusplus","C++"],["typescript","TypeScript"],["javascript","JavaScript"],["react","React"],["nextjs","Next.js"],["tailwind","Tailwind"]]],
  ["Backend & services","APIs, workers, microservices",[["fastapi","FastAPI"],["pydantic","Pydantic"],["temporal","Temporal"],["celery","Celery"],["kafka","Kafka"],["nginx","Nginx"],["graphql","GraphQL"],["swagger","OpenAPI"]]],
  ["Generative AI","Orchestration, retrieval, guardrails",[["openai","OpenAI"],["anthropic","Anthropic"],["gemini","Gemini"],["mistral","Mistral"],["openrouter","OpenRouter"],["huggingface","Transformers"],["ollama","Ollama"],["langchain","LangChain"],[null,"LlamaIndex"],[null,"LiteLLM"],[null,"Groq"],[null,"Bedrock"],[null,"MCP"],["pytorch","PyTorch"],["opencv","OpenCV"]]],
  ["Data & storage","Relational, document, graph, vector",[["mongodb","MongoDB"],["postgresql","PostgreSQL"],["neo4j","Neo4j"],["qdrant","Qdrant"],["redis","Redis"],["elasticsearch","Elasticsearch"],["kibana","Kibana"],["minio","MinIO"]]],
  ["Cloud & observability","Ship it, then watch it",[["docker","Docker"],["kubernetes","Kubernetes"],["aws","AWS"],["azure","Azure"],["linux","Linux"],["git","Git"],["github","GitHub"],["grafana","Grafana"],[null,"Langfuse"],["airflow","Airflow"],["sentry","Sentry"],["vercel","Vercel"]]]
];

export const PROJECTS: Project[] = [
  {n:"01",name:"CodeMesh",kind:"Developer tool · Founder",year:"2026",status:"Live",
   blurb:"Turns a code repository into a queryable knowledge graph so AI agents stop burning tokens reading files.",
   detail:"A CLI, MCP server and web UI that ingest a repo into an ontology-aware graph. Agents query relationships instead of grepping the filesystem — the same answer for a fraction of the context window.",
   bullets:["Repo → ontology → graph ingestion pipeline with an incremental queue","MCP server so Claude Code, Cursor and Codex query the graph natively","Benchmarked against filesystem-based agent retrieval on token cost and answer quality","Full deployment story: containers, runbooks, Slack notifications, production monitoring"],
   stack:["python","fastapi","neo4j","mongodb","docker","kubernetes","nextjs","anthropic"],
   href:"https://codemesh.cloud",hrefLabel:"codemesh.cloud"},
  {n:"02",name:"Tether",kind:"Open source · AstraKratos",year:"2026",status:"Open source",
   blurb:"Mirror your local AI coding sessions to a web UI — watch them, answer their prompts, steer them from anywhere.",
   detail:"Claude Code, Cursor and Codex sessions streamed to the browser, end-to-end encrypted. Approve a tool call from your phone while the run continues on your desk.",
   bullets:["End-to-end encrypted session mirroring between local agent and browser","Two-way control — answer prompts and redirect a run remotely","Works across Claude Code, Cursor and Codex sessions"],
   stack:["javascript","nextjs","docker","vercel"],
   href:"https://github.com/AstraKratos/tether",hrefLabel:"github.com/AstraKratos/tether"},
  {n:"03",name:"Pulse",kind:"Product · Hackathon winner",year:"2025",status:"Shipped",
   blurb:"An autonomous AI product manager that runs project coordination, stakeholder comms and delivery tracking.",
   detail:"Won Wexa AI's internal product innovation hackathon, then shipped. Pulse holds voice conversations with the team, finds blockers, and drives Jira until they clear.",
   bullets:["Voice-based agents that collect updates, surface blockers and keep stakeholders aligned","Autonomous workflows that create, update, prioritise and manage Jira tickets","A conversational Jira interface — query projects and generate summaries in natural language","Launched publicly on Product Hunt, drawing hundreds of early users"],
   stack:["python","fastapi","jira","slack","producthunt","openai"]},
  {n:"04",name:"Cursor Control for Paralyzed Individuals",kind:"Research · IEEE",year:"2023",status:"Published",
   blurb:"Facial-landmark cursor control and speech-to-text, so a computer can be driven by gaze and gesture alone.",
   detail:"A deep-learning HCI system: real-time eye and face detection turns gaze direction and facial gestures into cursor movement and clicks, with speech-to-text layered on for input.",
   bullets:["Real-time eye and face detection with OpenCV driving cursor movement and click events","Facial-landmark gesture vocabulary mapped to pointer actions","Integrated speech-to-text for accessible text entry"],
   stack:["python","opencv","pytorch","ieee"]},
  {n:"05",name:"Smart Attendance System",kind:"Computer vision",year:"2022",status:"Archived",
   blurb:"Facial recognition with YOLO that marks a 60–70 person classroom present, automatically, into a spreadsheet.",
   detail:"A single camera pass over a lecture hall, recognised faces resolved against a roster, attendance written straight to a sheet — no roll call.",
   bullets:["YOLO-based detection tuned for dense, small-face classroom frames","Recognises 60–70 members in a single pass","Writes attendance directly to an Excel sheet"],
   stack:["python","opencv","pytorch"],
   href:"https://github.com/AkhilAbhilashKella1711/Smart-Attendance-System-using-yolo",hrefLabel:"View on GitHub"}
];

export const AWARDS: Award[] = [
  ["2025","Winner — Product Innovation Hackathon","Wexa AI","Ideated and built Pulse, an autonomous AI product manager, then took it from hackathon demo to a public Product Hunt launch with hundreds of early users.","producthunt"],
  ["2023","IEEE Publication","IEEE","Facial Landmark-Based Cursor Control and Speech-to-Text System for Paralyzed Individuals — a deep-learning HCI system for gaze-driven computer control.","ieee"],
  ["2022","Smart India Hackathon Finalist","IIT Kanpur","Finalist among thousands of teams. Built an intelligent transportation system detecting overloaded vehicles, plus an energy-generating speed breaker converting vehicle kinetic energy into electricity.",null]
];

export const LINKS: Link[] = [
  ["github","GitHub","https://github.com/AkhilAbhilashKella1711","@AkhilAbhilashKella1711"],
  ["linkedin","LinkedIn","https://www.linkedin.com/in/kella-akhil-abhilash/","kella-akhil-abhilash"],
  ["github","AstraKratos","https://github.com/AstraKratos","Personal GitHub org"]
];

export type Step = { n: string; title: string; body: string; tech: string; em?: string };

/** The five stages the agent walks through as you scroll "Inside the work".
 *  The 3D module keys off the index, so order matters. */
export const STEPS: Step[] = [
  {
    n: "Step 01",
    title: "A goal arrives, in plain language",
    body: "No schema, no form. Someone says what they want done. The API takes it, validates the shape of it, and hands it to the agent layer as intent rather than instructions.",
    tech: "FastAPI · Pydantic · REST · async background workers",
  },
  {
    n: "Step 02",
    title: "The core picks a brain for the job",
    body: "Model routing across providers — something cheap and fast where that is enough, frontier reasoning where it is not. One interface, many backends, with cost and latency accounted for on every hop.",
    tech: "LiteLLM · OpenAI · Anthropic · Gemini · Mistral · Bedrock · Groq",
  },
  {
    n: "Step 03",
    title: "It reasons, then chooses a tool",
    body: "ReAct-style loops with function calling: think, pick an action, check it against the guardrails, act, observe. Every decision is traced, so a bad run can be read back instead of guessed at.",
    tech: "Tool calling · ReAct · Chain of thought · Guardrails · MCP · Langfuse",
  },
  {
    n: "Step 04",
    title: "Context comes from a graph, not a keyword",
    body: "Hybrid retrieval — vectors find what is similar, the graph finds what is |related|. Traversals connect users, documents, connectors, tasks and workflow nodes before a single token is generated.",
    tech: "Graph RAG · Vector RAG · Neo4j · Qdrant · MongoDB",
  },
  {
    n: "Step 05",
    title: "Connectors fire, the answer comes back",
    body: "The chosen action runs against real systems, failures are handled rather than swallowed, and the result streams back to the person who asked. Then the whole run stays observable.",
    tech: "Temporal · Celery · Kubernetes · Docker · Grafana",
  },
];

export type ProjectTrack = "backend" | "fde" | "aiml" | "memory";
export type PortfolioPersonaKey = "all" | "sde" | "fde" | "aiml" | "memory";

export interface PersonaNavLink {
  id: PortfolioPersonaKey;
  label: string;
  shortLabel: string;
  description: string;
  href: string;
}

export interface PersonaConfig {
  id: PortfolioPersonaKey;
  href: string;
  badgeLabel: string;
  navLabel: string;
  metaTitle: string;
  metaDescription: string;
  headline: string;
  tagline: string;
  highlights: HighlightItem[];
  projectTrack: "all" | ProjectTrack;
  projectIds?: readonly string[];
  resumeProjectIds?: readonly string[];
  projectsEyebrow: string;
  projectsHeading: string;
  projectsDescription: string;
  skillsDescription: string;
  skills: SkillCategory[];
  primaryResumeId?: "sde" | "fde" | "aiml";
  contactHeading: string;
  contactDescription: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  track: ProjectTrack;
  trackLabel: string;
  /** Leave out while the repository is private; the code links are then hidden. */
  repoUrl?: string;
  summary: string;
  problem: string;
  architecture: string[];
  verifiedMetrics: string[];
  stack: string[];
}

export interface ResumeTrack {
  id: string;
  label: string;
  shortLabel: string;
  description: string;
  href: string;
  filename: string;
}

export interface HighlightItem {
  title: string;
  description: string;
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  score: string;
  location?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date?: string;
  url?: string;
}

export interface OpenSourceItem {
  repo: string;
  title: string;
  summary: string;
  status: string;
  prUrl: string;
  issueUrl?: string;
}

export const PROFILE = {
  name: "Akash K",
  headline: "Software Engineer · Distributed Systems, API Integrations & Applied AI",
  tagline:
    "B.Tech CSE Undergraduate (2027 Batch) building concurrency-safe backend systems, secure API middleware, and evaluated ML/RAG pipelines.",
  location: "Bengaluru, Karnataka, India",
  shortLocation: "Bengaluru, India",
  batchBadge: "2027 B.Tech CSE",
  cgpaBadge: "8.38 CGPA",
  email: "akashk212k5@gmail.com",
  github: "https://github.com/Akashk2102",
  linkedin: "https://www.linkedin.com/in/akash-k2125",
} as const;

export const ENGINEERING_HIGHLIGHTS: HighlightItem[] = [
  {
    title: "Java 21 & Spring Boot",
    description: "Distributed concurrency & ACID systems",
  },
  {
    title: "Python & FastAPI",
    description: "OAuth 2.0, HMAC webhooks & async queues",
  },
  {
    title: "PyTorch, FAISS & XGBoost",
    description: "Leak-free ML, ONNX & RAG evaluation",
  },
  {
    title: "Automated Testing",
    description: "696 passing tests across 12 projects",
  },
];

export const RESUME_TRACKS: ResumeTrack[] = [
  {
    id: "sde",
    label: "SDE / Backend Resume",
    shortLabel: "SDE / Backend",
    description: "Distributed Java/Spring Boot, concurrency locks, Kafka & ACID systems",
    href: "/p1/resume/",
    filename: "Akash_K_SDE.pdf",
  },
  {
    id: "fde",
    label: "FDE / Integrations Resume",
    shortLabel: "FDE / Integrations",
    description: "FastAPI middleware, OAuth 2.0, HMAC webhooks, async queues & HITL",
    href: "/p2/resume/",
    filename: "Akash_K_FDE.pdf",
  },
  {
    id: "aiml",
    label: "AI / ML Resume",
    shortLabel: "AI / ML",
    description: "RAG retrieval, leak-free tabular ML, PyTorch-to-ONNX inference & evals",
    href: "/p3/resume/",
    filename: "Akash_K_AIML.pdf",
  },
];

export const PROJECT_TRACKS: { id: "all" | ProjectTrack; label: string; count: number }[] = [
  { id: "all", label: "All", count: 12 },
  { id: "backend", label: "Backend & SDE", count: 3 },
  { id: "fde", label: "API & FDE", count: 3 },
  { id: "aiml", label: "AI / ML & GenAI", count: 3 },
  { id: "memory", label: "AI Memory & Ingestion", count: 3 },
];

export const PROJECTS: Project[] = [
  // Track 1 — Backend & Distributed Systems
  {
    id: "velocityseat",
    title: "VelocitySeat",
    subtitle: "Distributed Event Ticket Booking Engine",
    track: "backend",
    trackLabel: "Backend & SDE",
    repoUrl: "https://github.com/Akashk2102/Velocityseat",
    summary:
      "High-concurrency event ticketing platform engineered to prevent double-bookings and race conditions.",
    problem:
      "Concurrent seat reservations and retried payment callbacks can cause double-bookings, orphaned seat locks, or duplicate ticket orders under burst load.",
    architecture: [
      "2-phase concurrency defense: Redis SET NX EX seat holds (10-min TTL, ordered multi-seat rollback, token-checked Lua release) paired with PostgreSQL SELECT ... FOR UPDATE row locks and unique constraints.",
      "Idempotency-Key header enforcement for safe payment/checkout retries.",
      "Asynchronous ticket dispatch and analytics via Apache Kafka consumers.",
      "Containerized via Docker Compose + Nginx with 7 Kubernetes manifests (HPA, liveness/readiness probes), Micrometer Prometheus telemetry (/actuator/prometheus), GitHub Actions CI, and 32 passing JUnit 5 / Mockito tests.",
    ],
    verifiedMetrics: [
      "32 JUnit 5 / Mockito tests",
      "Prometheus + K8s (HPA) + CI/CD",
      "10-min seat holds + rollback",
    ],
    stack: [
      "Java 21",
      "Spring Boot 3",
      "Spring Data JPA",
      "PostgreSQL",
      "Redis",
      "Apache Kafka",
      "React",
      "TypeScript",
      "Docker",
      "Kubernetes",
      "Prometheus",
      "GitHub Actions",
      "JUnit 5",
    ],
  },
  {
    id: "linksphere",
    title: "LinkSphere",
    subtitle: "Scalable URL Shortener & Analytics Platform",
    track: "backend",
    trackLabel: "Backend & SDE",
    repoUrl: "https://github.com/Akashk2102/LinkSphere",
    summary:
      "High-throughput URL shortening and privacy-aware click analytics service.",
    problem:
      "Redirect paths must sustain low latency and abuse protection while recording click telemetry asynchronously without leaking raw user IP addresses.",
    architecture: [
      "7-character Base62 encoding (~3.52T unique codes) with 5-attempt collision retry and reserved-keyword filtering.",
      "Redis cache-aside HTTP 302 redirection with fail-open fallback to PostgreSQL and sliding-window rate limits (120 req/min/IP redirects, 30 req/min/user creation).",
      "Non-blocking @Async click-event ingestion (ThreadPoolTaskExecutor) with atomic PostgreSQL increments and salted SHA-256 IP hashing.",
    ],
    verifiedMetrics: [
      "22 passing JUnit 5 tests",
      "~3.52T Base62 codes",
      "120 req/min/IP redirect limit",
      "30 req/min/user create limit",
    ],
    stack: [
      "Java 21",
      "Spring Boot 3",
      "Redis",
      "PostgreSQL",
      "React",
      "TypeScript",
      "Docker",
      "OpenAPI",
    ],
  },
  {
    id: "shopsphere",
    title: "ShopSphere",
    subtitle: "E-Commerce & Order Management Platform",
    track: "backend",
    trackLabel: "Backend & SDE",
    repoUrl: "https://github.com/Akashk2102/Shopsphere",
    summary:
      "Full-stack e-commerce platform with role-based access control, inventory audit logs, and simulated checkout flows.",
    problem:
      "Order management requires strict authorization boundaries, traceable stock mutations, and realistic payment webhook state transitions.",
    architecture: [
      "37 REST endpoints across 9 controllers secured with Spring Security JWT and Customer/Admin RBAC.",
      "Built-in Stripe-style simulated PaymentIntent + webhook gateway (pi_test_..., payment_intent.succeeded) for end-to-end checkout state transitions.",
      "ACID inventory deduction/restock audit logs, Swagger UI (/swagger-ui.html), Micrometer Prometheus counters (/actuator/prometheus), GitHub Actions CI, and 13 passing Maven/JUnit tests.",
    ],
    verifiedMetrics: [
      "37 REST endpoints",
      "13 passing JUnit tests",
      "Prometheus + ACID audit logs",
    ],
    stack: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "JPA",
      "PostgreSQL",
      "React",
      "TypeScript",
      "Docker",
      "Prometheus",
      "GitHub Actions",
    ],
  },

  // Track 2 — API Integrations & Forward Deployed Systems
  {
    id: "integrationhub",
    title: "IntegrationHub",
    subtitle: "Multi-Service API Connector & Middleware",
    track: "fde",
    trackLabel: "API & FDE",
    repoUrl: "https://github.com/Akashk2102/IntegrationHub",
    summary:
      "Unified integration middleware connecting external provider APIs with encrypted auth, payload mapping, and failure recovery.",
    problem:
      "Integrating heterogeneous SaaS webhooks and OAuth providers requires consistent signature verification, secret protection, rate limiting, and recoverable failure queues.",
    architecture: [
      "Built GitHub, Stripe, and Slack connectors supporting OAuth 2.0 authorization code flow (Redis 600s TTL state), Fernet encryption at rest, and proactive token refresh (<300s expiry).",
      "Constant-time HMAC webhook verification (X-Hub-Signature-256, Stripe-Signature, X-Slack-Signature), bidirectional 11-function JSON payload mapper, and Redis fixed-window rate limiting.",
      "Terminal database dead-letter state (RequestStatus.DEAD) with manual replay, architecture, API, and deployment guides in docs/, 82 passing Pytest tests, and ruff clean.",
    ],
    verifiedMetrics: [
      "82 passing Pytest tests",
      "3 provider connectors",
      "OAuth + HMAC · ruff clean",
    ],
    stack: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Redis",
      "OAuth 2.0",
      "JWT",
      "Fernet",
      "Pytest",
      "Ruff",
    ],
  },
  {
    id: "connectflow",
    title: "ConnectFlow",
    subtitle: "AI Customer Communication & Webhook Platform",
    track: "fde",
    trackLabel: "API & FDE",
    repoUrl: "https://github.com/Akashk2102/ConnectFlow",
    summary:
      "Event-driven customer communication service combining webhook security with human-approved LLM tool calling.",
    problem:
      "Automated support webhooks must reject forged payloads, deduplicate retried deliveries, and guard financial actions like refunds behind explicit human approval.",
    architecture: [
      "OpenAPI REST operations plus Strawberry GraphQL (/graphql) in async FastAPI (SQLAlchemy 2.0), Swagger/ReDoc docs, and an exported Postman v2.1 collection.",
      "Constant-time Base64 HMAC-SHA256 inbound webhook verification and unique database-enforced provider_message_id idempotency.",
      "Google Gemini structured JSON tool calling and MCPServer bridge (fetch_order_status, create_support_ticket, and HITL approval-gated issue_refund), GitHub Actions CI, and 41 passing Pytest tests.",
    ],
    verifiedMetrics: [
      "41 passing Pytest tests",
      "GraphQL + REST + MCP Server",
      "HITL refund gating + Postman",
    ],
    stack: [
      "Python",
      "FastAPI",
      "GraphQL",
      "MCP",
      "SQLAlchemy",
      "PostgreSQL",
      "Gemini API",
      "Pydantic",
      "Pytest",
      "Postman",
    ],
  },
  {
    id: "supportops",
    title: "SupportOps",
    subtitle: "AI Support Triage & HITL Workflow Engine",
    track: "fde",
    trackLabel: "API & FDE",
    repoUrl: "https://github.com/Akashk2102/SupportOps",
    summary:
      "Multi-role customer support platform decoupling knowledge-base retrieval + LLM ticket triage into a custom Redis async worker with strict approval controls.",
    problem:
      "Synchronous LLM triage slows ticket ingestion, while unguarded AI drafts risk publishing unverified responses or colliding on concurrent agent edits.",
    architecture: [
      "24 REST endpoints with role-based access serving 3 React 18 workspaces (Customer, Agent, Admin).",
      "Custom redis.asyncio job queue (LPUSH/BRPOP), sorted-set exponential backoff retries, Dead Letter Queue (supportops:ai_dlq), and FastAPI BackgroundTasks fallback.",
      "Human-in-the-Loop approval enforced by PostgreSQL CheckConstraint, 409 Conflict idempotency guards, and immutable audit_logs; 27 passing Pytest tests.",
    ],
    verifiedMetrics: [
      "27 passing Pytest tests",
      "24 RBAC endpoints",
      "Redis DLQ + CheckConstraint",
    ],
    stack: [
      "Python",
      "FastAPI",
      "Redis 7",
      "PostgreSQL 16",
      "React 18",
      "Keyword Retrieval",
      "OpenAI / Gemini",
      "Docker",
      "Pytest",
    ],
  },

  // Track 3 — AI / ML & GenAI Research
  {
    id: "p04-algorithmic-diversity",
    title: "P04 — Algorithmic Diversity Retrieval",
    subtitle: "Hybrid BM25 + FAISS RAG & Diversity Re-Ranking",
    track: "aiml",
    trackLabel: "AI / ML & GenAI",
    repoUrl: "https://github.com/Akashk2102/p04-algorithmic-diversity",
    summary:
      "Hybrid BM25 + FAISS RAG pipeline and Stage-2 diversity re-ranker evaluating whether algorithm-aware retrieval improves LLM code generation context over semantic similarity alone.",
    problem:
      "Dense semantic retrieval frequently fills tight prompt token budgets with near-duplicate examples, limiting algorithmic coverage for code generation.",
    architecture: [
      "Processed NVIDIA OpenCodeReasoning with problem-id GroupShuffleSplit (70/10/20, zero overlap) and 19 algorithm tags, audited on a small 12-case gold set (0.8837 Micro F1).",
      "Built vectorized train-only Okapi BM25 + all-MiniLM-L6-v2 FAISS fused via RRF (alpha=0.5, rrf_k=60) with a Stage-2 greedy diversity re-ranker (top-100 pool) benchmarked across 6 strategies and 3 seeds under a 1,500-token budget.",
      "Hybrid re-ranking reached 0.7506 gold Recall@K & 0.8889 gold MRR while cutting redundancy 44.3% (0.2555 vs 0.4588) in 6.42 ms/query; extended with a LangGraph stateful stderr-repair loop, FastMCP server (search_algorithmic_examples, tag_problem_algorithms, execute_python_sandbox), Gemini API + Ollama adapters, python -I sandbox runner, and 19 passing Pytest tests.",
    ],
    verifiedMetrics: [
      "0.7506 gold Recall@K · 0.8889 MRR",
      "LangGraph + FastMCP + Gemini",
      "44.3% less redundancy · 19 Pytest",
    ],
    stack: [
      "Python",
      "LangGraph",
      "MCP",
      "Sentence Transformers",
      "FAISS",
      "BM25",
      "Gemini API",
      "Ollama",
      "Pytest",
    ],
  },
  {
    id: "fraudguard",
    title: "FraudGuard",
    subtitle: "Financial Transaction Fraud Detection System",
    track: "aiml",
    trackLabel: "AI / ML & GenAI",
    repoUrl: "https://github.com/Akashk2102/FraudGuard",
    summary:
      "Leak-free tabular ML and anomaly detection pipeline with explainability, MLflow tracking, and FastAPI serving.",
    problem:
      "Extreme class imbalance and naive random splits or global scaling cause data leakage and inflated offline metrics in transaction fraud models.",
    architecture: [
      "Cleaned 284,807 OpenML credit-card transactions to 283,726 deduplicated rows (0.1667% fraud) using a strict chronological 60/20/20 split (max(Time_train) < min(Time_val) < min(Time_test)).",
      "Enforced zero leakage (SimpleImputer, RobustScaler, and SMOTE inside imblearn.pipeline.Pipeline CV folds only), benchmarking Logistic Regression, Decision Tree, Random Forest, XGBoost, and Isolation Forest.",
      "Tuned XGBoost achieved 0.7869 PR-AUC, 0.9763 ROC-AUC, and 0.8030 F1 (0.9138 precision, 0.8514 Recall @ 1% FPR) on the held-out test set; includes SHAP TreeExplainer, MLflow (9 logged runs + registered model v1), DuckDB SQL cohort drift & KPI monitoring, 5 FastAPI endpoints (including /analytics/summary), and 20 passing Pytest tests.",
    ],
    verifiedMetrics: [
      "0.7869 PR-AUC · 0.9763 ROC-AUC",
      "DuckDB SQL cohort analytics",
      "20 passing Pytest tests",
    ],
    stack: [
      "Python",
      "DuckDB SQL",
      "Scikit-learn",
      "XGBoost",
      "Isolation Forest",
      "SMOTE",
      "SHAP",
      "MLflow",
      "FastAPI",
      "Pytest",
      "Docker",
    ],
  },
  {
    id: "emotix-ai",
    title: "Emotix AI",
    subtitle: "Facial Expression Classification & Inference Engine",
    track: "aiml",
    trackLabel: "AI / ML & GenAI",
    repoUrl: "https://github.com/Akashk2102/emotixAI",
    summary:
      "7-class facial expression recognition API focused on low-latency PyTorch-to-ONNX CPU inference serving.",
    problem:
      "Running unoptimized PyTorch vision models per request on CPU introduces latency overhead and inconsistent preprocessing under lighting shifts.",
    architecture: [
      "Implemented OpenCV Haar Cascade + CLAHE illumination normalization, BaselineEmotionCNN, and EmotionResNet18.",
      "Exported ResNet-18 to ONNX Runtime with outputs matching PyTorch to within 1e-6, and benchmarked both on CPU (ONNX was faster in every recorded run).",
      "FastAPI inference service with once-on-startup model loading and eval() / torch.no_grad() mode, React/TS frontend, and 15 passing Pytest tests.",
    ],
    verifiedMetrics: [
      "ONNX matches PyTorch (<1e-6)",
      "Repeatable CPU benchmark",
      "15 passing Pytest tests",
    ],
    stack: [
      "Python",
      "PyTorch",
      "ResNet-18",
      "OpenCV",
      "ONNX Runtime",
      "FastAPI",
      "React",
      "TypeScript",
      "Pytest",
    ],
  },

  // Track 4 — AI Memory Systems, Vector Search & Ingestion
  {
    id: "harmony-memory",
    title: "Harmony Memory",
    subtitle: "Low-Latency Personal AI Memory & Hybrid Retrieval Engine",
    track: "memory",
    trackLabel: "Memory & Vector DB",
    repoUrl: "https://github.com/Akashk2102/harmony-memory",
    summary:
      "Policy-governed persistent memory engine delivering <4ms zero-LLM hot hybrid retrieval and $0.0045/user/month unit economics.",
    problem:
      "Calling an LLM on every memory read creates high tail latency and cost, while naive vector search leaks stale, opted-out, or cross-context facts.",
    architecture: [
      "Engineered a two-path architecture separating zero-LLM hot retrieval (<300 ms SLA) from policy-gated async Gemini/OpenAI extraction and consolidation.",
      "Fused SQLite FTS5 BM25 lexical recall, TF-IDF cosine similarity (optional MiniLM embeddings), query-coverage scaling, multiplicative recency decay, and TTL/tombstone filters to reach p50 = 0.386 ms and p95 = 3.431 ms.",
      "Enforced transactional SQLite WAL commits (DELETE before UPSERT, slot_key supersession) behind deterministic PII/opt-out guardrails; passed 16/16 live Gemini chronological replay checkpoints ($0.00448/user/mo), 25/25 Pytest tests, and Ruff checks.",
    ],
    verifiedMetrics: [
      "0.386 ms p50 · 3.431 ms p95",
      "16/16 replay · $0.0045/user/mo",
      "25/25 Pytest + Ruff clean",
    ],
    stack: [
      "Python 3.11",
      "FastAPI",
      "SQLite FTS5 / WAL",
      "TF-IDF / MiniLM",
      "Gemini API",
      "Pydantic",
      "Pytest",
    ],
  },
  {
    id: "agent-memory-service",
    title: "Agent Memory Service",
    subtitle: "Explainable Agent Memory with Decay & Right to Erasure",
    track: "memory",
    trackLabel: "Memory & Vector DB",
    summary:
      "Self-hosted memory for AI agents that explains every recall score, retires outdated facts, and can permanently forget a person on request.",
    problem:
      "Agents that remember everything return outdated facts, cannot explain why a memory was chosen, and leave personal data behind in embeddings and summaries after a deletion request.",
    architecture: [
      "Async FastAPI service on PostgreSQL 16 + pgvector (HNSW) with local MiniLM embeddings; every recall returns its meaning, recency, importance, and strength scores. No paid API needed.",
      "Single-transaction erasure removes a person's events, embeddings, summaries, and source links, then issues a Deletion Certificate with exact counts and a SHA-256 hash.",
      "Scheduled expiry, decay, and consolidation jobs with per-category retention rules, plus hashed agent API keys, rate limits, and an audit log.",
      "Evaluated on 160 questions over synthetic data: newer-fact precedence raised right-memory-first from 68.8% to 77.5% and ranked the current fact above the old one in 65 of 65 cases. Decay cost 2 questions; consolidation left 27% fewer distinct memories.",
      "Ships with a Python SDK, sample agent, Admin Console, Docker Compose, and 344 passing Pytest tests.",
    ],
    verifiedMetrics: [
      "344 passing Pytest tests",
      "65/65 new facts ranked above old",
      "Erasure + Deletion Certificate",
    ],
    stack: [
      "Python",
      "FastAPI",
      "PostgreSQL 16",
      "pgvector",
      "MiniLM Embeddings",
      "asyncio",
      "Docker",
      "Pytest",
    ],
  },
  {
    id: "gst-invoice-inbox",
    title: "GST Invoice Inbox",
    subtitle: "Multi-Tenant Document Ingestion & SQL Validation Engine",
    track: "memory",
    trackLabel: "Document AI & SQL",
    summary:
      "Multi-client PDF/image document ingestion, OCR preprocessing, and DuckDB/SQLAlchemy validation platform.",
    problem:
      "Financial and enterprise document pipelines ingest mixed text PDFs and degraded phone scans that fail brittle extractors and leak across tenant scopes.",
    architecture: [
      "Built a multi-client, FY-isolated SQLAlchemy 2.0 + Pydantic v2 ingestion schema (Postgres-ready via DATABASE_URL) with watched-folder scanning and SHA-256 deduplication.",
      "Paired PyMuPDF native text extraction with OpenCV preprocessing (2400px upscale, bilateral denoise, Hough-line deskew, CLAHE) + Tesseract/RapidOCR and Gemini/OpenAI/Ollama structured extraction.",
      "Benchmarked 150 synthetic invoices: 100.0% exact field accuracy across 90 text PDFs and 99.4% (+30.9 pp) OCR accuracy across 60 degraded scans, with DuckDB/Pandas registers, Docker Compose, and 56 passing Pytest tests.",
    ],
    verifiedMetrics: [
      "100% on 90 synthetic PDFs",
      "99.4% OCR on 60 synthetic scans",
      "56 passing Pytest tests",
    ],
    stack: [
      "Python",
      "FastAPI",
      "SQLAlchemy 2.0",
      "PostgreSQL-ready",
      "DuckDB SQL",
      "PyMuPDF",
      "OpenCV",
      "Docker",
      "Pytest",
    ],
  },
];

export const FEATURED_PROJECT_IDS = [
  "velocityseat",
  "agent-memory-service",
  "harmony-memory",
  "p04-algorithmic-diversity",
  "integrationhub",
  "supportops",
  "fraudguard",
] as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Languages",
    items: ["Java 21", "Python", "TypeScript", "SQL"],
  },
  {
    category: "Backend & APIs",
    items: [
      "Spring Boot 3",
      "FastAPI",
      "PostgreSQL",
      "Redis (Locks & DLQ)",
      "Apache Kafka",
      "OAuth 2.0 & HMAC",
    ],
  },
  {
    category: "AI / ML & Retrieval",
    items: [
      "PyTorch",
      "ONNX Runtime",
      "XGBoost & SHAP",
      "FAISS & BM25 (RAG)",
      "LangGraph & MCP",
      "Gemini / OpenAI API",
    ],
  },
  {
    category: "Cloud & Verification",
    items: [
      "AWS (EC2, S3)",
      "Docker",
      "Kubernetes",
      "Prometheus",
      "JUnit 5 & Pytest",
      "Playwright",
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: "Dayananda Sagar University",
    degree: "B.Tech, Computer Science & Engineering",
    period: "Sept 2023 – 2027 Expected",
    score: "CGPA: 8.38 / 10",
    location: "Bengaluru, Karnataka",
  },
  {
    institution: "SBGNS Rural Composite PU College",
    degree: "Pre-University, PCMB",
    period: "June 2021 – March 2023",
    score: "87.83%",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "AWS Academy Cloud Architecting",
    issuer: "AWS Academy",
    date: "Oct 2026",
    url: "https://www.credly.com/go/J2yRreHa",
  },
  {
    title: "AWS Academy Cloud Foundations",
    issuer: "AWS Academy",
    date: "Oct 2026",
    url: "https://www.credly.com/go/QMdqZ9sO",
  },
  {
    title: "Agile Scrum in Practice",
    issuer: "Infosys Springboard",
    date: "Apr 2026",
    url: "https://drive.google.com/file/d/1nJVuB26m4GPvieGS23xAV8hp00zHsitB/view?usp=sharing",
  },
  {
    title: "Network Fundamentals",
    issuer: "Infosys Springboard",
    date: "Oct 2025",
  },
];

export const OPEN_SOURCE: OpenSourceItem[] = [
  {
    repo: "tensorpass/aiconnect",
    title: "TensorPass AI Connect — PR #700 & Issue #704",
    summary:
      "Reported an McpToolSource error-handling bug with a standalone Node.js reproduction (Issue #704, closed as completed), and submitted a retry fix for failed chat turns with unit and Playwright E2E tests (PR #700, not merged).",
    status: "Issue #704 Completed · PR #700 Closed, Not Merged",
    prUrl: "https://github.com/tensorpass/aiconnect/pull/700",
    issueUrl: "https://github.com/tensorpass/aiconnect/issues/704",
  },
];

export const PERSONA_NAV_LINKS: PersonaNavLink[] = [
  {
    id: "all",
    label: "All Tracks",
    shortLabel: "Overview",
    description: "Complete 12-project engineering overview across SDE, FDE, AI/ML & Memory Systems",
    href: "/",
  },
  {
    id: "sde",
    label: "SDE / Backend",
    shortLabel: "SDE",
    description: "Distributed Java 21, Spring Boot, Redis locks, PostgreSQL ACID & Kafka",
    href: "/p1",
  },
  {
    id: "fde",
    label: "FDE / Integrations",
    shortLabel: "FDE",
    description: "FastAPI middleware, OAuth 2.0, HMAC webhooks, Redis DLQ & HITL workflows",
    href: "/p2",
  },
  {
    id: "aiml",
    label: "AI / ML",
    shortLabel: "AI / ML",
    description: "Hybrid BM25+FAISS RAG, XGBoost + SHAP fraud detection & ONNX serving",
    href: "/p3",
  },
  {
    id: "memory",
    label: "AI Memory & Vector DB",
    shortLabel: "Memory / Vector DB",
    description: "Low-latency hybrid memory stores, FAISS/BM25 retrieval, PDF ingestion & PostgreSQL",
    href: "/p4",
  },
];

export const PERSONA_CONFIGS: Record<PortfolioPersonaKey, PersonaConfig> = {
  all: {
    id: "all",
    href: "/",
    badgeLabel: "Engineering Overview",
    navLabel: "Overview",
    metaTitle: "Akash K — Software Engineer | Distributed Systems, APIs & Applied AI",
    metaDescription:
      "B.Tech CSE Undergraduate (2027 Batch) in Bengaluru, India building concurrency-safe Java/Spring Boot backends, FastAPI integration middleware, and evaluated ML/RAG pipelines.",
    headline: PROFILE.headline,
    tagline: PROFILE.tagline,
    highlights: ENGINEERING_HIGHLIGHTS,
    projectTrack: "all",
    /** Strongest projects for this resume; the portfolio page keeps its own track list. */
    resumeProjectIds: ["velocityseat", "agent-memory-service", "supportops", "fraudguard"],
    projectsEyebrow: "Selected Engineering Work",
    projectsHeading: "Tested Systems & Research",
    projectsDescription:
      "12 projects spanning concurrency-safe Java backends, OAuth/webhook integration middleware, hybrid AI memory stores, and evaluated ML/RAG pipelines.",
    skillsDescription:
      "Core technologies I have built and tested with across distributed backends, integration APIs, and applied AI.",
    skills: SKILL_CATEGORIES,
    contactHeading: "Open to SWE, Backend, FDE & AI/ML Internships",
    contactDescription:
      "Available for engineering internships and 2027 new-grad roles. Reach out directly via email or inspect my web resume.",
  },
  sde: {
    id: "sde",
    href: "/p1",
    badgeLabel: "SDE / Backend Track",
    navLabel: "SDE",
    metaTitle: "Akash K — Software Development Engineer | Java 21, Spring Boot & Distributed Systems",
    metaDescription:
      "SDE & Backend portfolio of Akash K (Bengaluru, 2027 B.Tech CSE): VelocitySeat concurrency locks, LinkSphere rate-limited redirects, and ShopSphere RBAC APIs.",
    headline: "Software Development Engineer · Distributed Systems & Concurrency-Safe Backends",
    tagline:
      "B.Tech CSE Undergraduate (2027 Batch) building Java 21 & Spring Boot services with atomic Redis seat holds, PostgreSQL row-level locking, Kafka event pipelines, and JUnit 5 test suites.",
    highlights: [
      {
        title: "Java 21 & Spring Boot 3",
        description: "REST APIs, Spring Security JWT & RBAC",
      },
      {
        title: "Concurrency & ACID Safety",
        description: "Redis SET NX EX holds & SELECT ... FOR UPDATE",
      },
      {
        title: "Async & Event Systems",
        description: "Apache Kafka consumers, @Async & rate limiters",
      },
      {
        title: "Verified Backend Testing",
        description: "67 JUnit 5 / Mockito tests, Prometheus & K8s",
      },
    ],
    projectTrack: "backend",
    /** Strongest projects for this resume; the portfolio page keeps its own track list. */
    resumeProjectIds: ["velocityseat", "agent-memory-service", "linksphere"],
    projectsEyebrow: "Backend & Distributed Systems",
    projectsHeading: "Core SDE Engineering Projects",
    projectsDescription:
      "3 full-stack Java/Spring Boot repositories focused on concurrency control, low-latency caching, idempotency, and ACID persistence.",
    skillsDescription:
      "Core languages, backend frameworks, concurrency stores, and automated verification.",
    skills: [
      {
        category: "Languages",
        items: ["Java 21", "Python", "TypeScript", "SQL"],
      },
      {
        category: "Backend & Concurrency",
        items: ["Spring Boot 3", "FastAPI", "Spring Security (JWT)", "JPA / Hibernate", "REST APIs", "Microservices"],
      },
      {
        category: "Data & Messaging",
        items: ["PostgreSQL", "Redis (Locks & Rate Limiting)", "Apache Kafka", "React / Next.js"],
      },
      {
        category: "Cloud & Testing",
        items: ["AWS (EC2, S3)", "Docker", "Kubernetes", "Prometheus", "JUnit 5 & Mockito", "GitHub Actions"],
      },
    ],
    primaryResumeId: "sde",
    contactHeading: "Open to Software Development & Backend Engineering Roles",
    contactDescription:
      "Available for SDE / Backend engineering internships and 2027 new-grad roles. Inspect my SDE web resume or reach out via email.",
  },
  fde: {
    id: "fde",
    href: "/p2",
    badgeLabel: "FDE / Integrations Track",
    navLabel: "FDE",
    metaTitle: "Akash K — Forward Deployed Engineer | FastAPI, Webhooks & Agentic Integrations",
    metaDescription:
      "Forward Deployed & Integration Engineering portfolio of Akash K: IntegrationHub (82 Pytest), ConnectFlow GraphQL/MCP/Gemini (41 Pytest), and SupportOps Redis DLQ (27 Pytest).",
    headline: "Forward Deployed Engineer · Secure APIs, Webhooks & Agentic Workflows",
    tagline:
      "B.Tech CSE Undergraduate (2027 Batch) shipping OAuth 2.0 connector middleware, constant-time HMAC webhook verification, async Redis DLQ workers, and HITL-gated Gemini/OpenAI automations.",
    highlights: [
      {
        title: "FastAPI & SQLAlchemy 2.0",
        description: "OpenAPI contracts, RBAC & 409 idempotency",
      },
      {
        title: "Auth & Webhook Security",
        description: "OAuth 2.0, Fernet encryption & HMAC-SHA256",
      },
      {
        title: "Agentic Tool Calling & HITL",
        description: "Pydantic JSON, Gemini/OpenAI & approval gates",
      },
      {
        title: "Reliability & Recovery",
        description: "Redis backoff + DLQ, DB replay & 150 Pytest tests",
      },
    ],
    projectTrack: "fde",
    projectsEyebrow: "API Middleware & Customer Engineering",
    projectsHeading: "Forward Deployed & Integration Systems",
    projectsDescription:
      "3 Python/FastAPI repositories built for secure third-party integrations, reliable async job delivery, and human-in-the-loop AI workflows.",
    skillsDescription:
      "API integration protocols, webhook verification, async queues, and agentic workflows.",
    skills: [
      {
        category: "Languages & Frameworks",
        items: ["Python", "FastAPI", "Java 21 (Spring Boot)", "TypeScript", "SQL"],
      },
      {
        category: "APIs & Auth Security",
        items: ["REST & GraphQL", "OAuth 2.0", "HMAC-SHA256 Webhooks", "Fernet KMS", "Idempotency"],
      },
      {
        category: "Queues & Agentic AI",
        items: ["PostgreSQL & SQLAlchemy", "Redis (Async Workers & DLQ)", "Gemini / OpenAI API", "MCP & Tool Calling", "HITL Guards"],
      },
      {
        category: "Cloud & Verification",
        items: ["AWS (EC2, S3)", "Docker", "Pytest", "Playwright", "OpenAPI"],
      },
    ],
    primaryResumeId: "fde",
    contactHeading: "Open to Forward Deployed & Integration Engineering Roles",
    contactDescription:
      "Available for FDE, Integrations, and AI Backend internships and 2027 new-grad roles. Inspect my FDE web resume or reach out via email.",
  },
  aiml: {
    id: "aiml",
    href: "/p3",
    badgeLabel: "AI / ML Engineering Track",
    navLabel: "AI / ML",
    metaTitle: "Akash K — AI / ML Engineer | Hybrid RAG, Tabular ML & ONNX Inference",
    metaDescription:
      "AI / ML portfolio of Akash K: P04 Hybrid BM25+FAISS RAG (0.7506 gold Recall@K, 6.42 ms), FraudGuard XGBoost + SHAP (0.9763 ROC-AUC), and Emotix AI ONNX serving.",
    headline: "AI / ML Engineer · Hybrid RAG Retrieval, Leak-Free ML & Low-Latency Inference",
    tagline:
      "B.Tech CSE Undergraduate (2027 Batch) building hybrid BM25 + FAISS re-ranking pipelines, leak-free chronological XGBoost models with SHAP & MLflow, and PyTorch APIs served through ONNX Runtime.",
    highlights: [
      {
        title: "Hybrid RAG & Re-Ranking",
        description: "BM25 + FAISS RRF fusion & diversity re-ranking",
      },
      {
        title: "Leak-Free Tabular ML",
        description: "Chronological splits, SMOTE in CV & SHAP",
      },
      {
        title: "PyTorch & ONNX Runtime",
        description: "ResNet-18 export with verified output parity",
      },
      {
        title: "Rigorous Offline Evals",
        description: "Recall@K, MRR, graded nDCG@K & MLflow tracking",
      },
    ],
    projectTrack: "aiml",
    /** Strongest projects for this resume; the portfolio page keeps its own track list. */
    resumeProjectIds: ["agent-memory-service", "p04-algorithmic-diversity", "fraudguard"],
    projectsEyebrow: "Applied ML, Retrieval & Inference",
    projectsHeading: "AI / ML & Retrieval Systems",
    projectsDescription:
      "3 evaluated ML and retrieval pipelines emphasizing zero data leakage, multi-seed benchmarking, explainability, and fast CPU serving.",
    skillsDescription:
      "Retrieval evaluation, tabular ML, PyTorch computer vision, ONNX serving, and MLOps tooling.",
    skills: [
      {
        category: "Languages & Serving",
        items: ["Python", "FastAPI", "SQL", "DuckDB", "Pytest"],
      },
      {
        category: "Retrieval & Agentic AI",
        items: ["FAISS & BM25 (Hybrid RAG)", "Sentence Transformers", "MMR Re-Ranking", "LangGraph & MCP", "Gemini API"],
      },
      {
        category: "ML, Vision & Inference",
        items: ["PyTorch", "ONNX Runtime", "XGBoost & Scikit-learn", "Isolation Forest", "ResNet-18 & OpenCV", "SHAP"],
      },
      {
        category: "MLOps & Cloud",
        items: ["MLflow", "Docker", "AWS (EC2, S3)", "Evaluation (Recall@K / nDCG@K)"],
      },
    ],
    primaryResumeId: "aiml",
    contactHeading: "Open to AI / ML & Applied GenAI Engineering Roles",
    contactDescription:
      "Available for AI/ML and GenAI engineering internships and 2027 new-grad roles. Inspect my AI/ML web resume or reach out via email.",
  },
  memory: {
    id: "memory",
    href: "/p4",
    badgeLabel: "AI Memory & Vector DB",
    navLabel: "Vector DB",
    metaTitle: "Akash K — AI Memory Systems, Vector Search & SQL Retrieval Engineering",
    metaDescription:
      "AI Memory Systems & Vector DB portfolio of Akash K: Agent Memory Service (pgvector recall, decay & erasure), Harmony Memory (0.386 ms p50 hybrid store), P04 BM25+FAISS RAG (0.7506 Recall@K, 6.42 ms), GST Invoice PDF ingestion, and SupportOps PostgreSQL 16.",
    headline: "AI Memory Systems · Vector Search, Hybrid Retrieval & SQL Pipelines",
    tagline:
      "B.Tech CSE Undergraduate (2027 Batch) engineering sub-4ms persistent agent memory stores, BM25 + FAISS hybrid RAG benchmarks, multi-format PDF/doc ingestion pipelines, and PostgreSQL 16 / SQLAlchemy backends.",
    highlights: [
      {
        title: "Hybrid Memory Engines",
        description: "FTS5 BM25 + cosine decay, WAL & TTL (0.386 ms p50)",
      },
      {
        title: "Dense & RRF Retrieval",
        description: "FAISS + all-MiniLM-L6-v2 benchmarks (0.751 Recall@K)",
      },
      {
        title: "Document & Code Ingestion",
        description: "PyMuPDF PDF parsing, OpenCV OCR & SHA-256 dedup",
      },
      {
        title: "PostgreSQL & SQLAlchemy",
        description: "Relational schemas, ACID guards, DuckDB & Docker",
      },
    ],
    projectTrack: "memory",
    /** Strongest projects for this resume; the portfolio page keeps its own track list. */
    resumeProjectIds: ["agent-memory-service", "harmony-memory", "p04-algorithmic-diversity", "gst-invoice-inbox"],
    projectIds: [
      "agent-memory-service",
      "harmony-memory",
      "p04-algorithmic-diversity",
      "gst-invoice-inbox",
      "supportops",
    ],
    projectsEyebrow: "Memory Stores, Retrieval & Ingestion",
    projectsHeading: "AI Memory & Vector DB Systems",
    projectsDescription:
      "5 focused systems covering explainable agent memory with right to erasure, dense/lexical hybrid ranking benchmarks, multi-format document ingestion, and PostgreSQL 16 async pipelines.",
    skillsDescription:
      "Databases, hybrid vector + keyword retrieval, document ingestion pipelines, and automated latency/recall evaluation.",
    skills: [
      {
        category: "Languages & Databases",
        items: ["Python", "SQL", "PostgreSQL 16", "SQLAlchemy 2.0", "DuckDB SQL", "SQLite (FTS5 / WAL)", "Redis"],
      },
      {
        category: "Vector Search & Memory",
        items: ["pgvector", "FAISS", "BM25", "RRF Hybrid Search", "Sentence Transformers", "Cosine Similarity", "Chunking & TTL"],
      },
      {
        category: "Ingestion & Backends",
        items: ["FastAPI", "Pydantic", "PyMuPDF", "OpenCV & OCR", "OpenAI / Gemini", "Async Queues"],
      },
      {
        category: "Evals & Infrastructure",
        items: ["Recall@K / MRR / nDCG@K", "Latency Profiling", "Docker", "AWS (EC2, S3)", "Pytest", "Playwright"],
      },
    ],
    contactHeading: "Open to AI Memory Systems, Vector DB & RAG Infrastructure Roles",
    contactDescription:
      "Available for AI Memory, Vector Search, and Backend/Data engineering internships and 2027 new-grad roles. Inspect my tailored web resume or reach out via email.",
  },
};

export function getPersonaConfig(persona: PortfolioPersonaKey): PersonaConfig {
  return PERSONA_CONFIGS[persona];
}

export function getPersonaBasePath(persona: PortfolioPersonaKey): string {
  switch (persona) {
    case "sde":
      return "/p1";
    case "fde":
      return "/p2";
    case "aiml":
      return "/p3";
    case "memory":
      return "/p4";
    default:
      return "";
  }
}

export function getPersonaResumeHref(persona: PortfolioPersonaKey): string {
  const base = getPersonaBasePath(persona);
  return base ? `${base}/resume/` : "/resume/";
}

export function getProjectsForPersona(persona: PortfolioPersonaKey): Project[] {
  const config = PERSONA_CONFIGS[persona];
  if (config.projectIds) {
    return config.projectIds
      .map((id) => PROJECTS.find((p) => p.id === id))
      .filter((p): p is Project => p !== undefined);
  }
  if (config.projectTrack === "all") {
    return FEATURED_PROJECT_IDS.map((id) => PROJECTS.find((p) => p.id === id)).filter(
      (p): p is Project => p !== undefined
    );
  }
  return PROJECTS.filter((p) => p.track === config.projectTrack);
}

export function getResumeProjects(persona: PortfolioPersonaKey): Project[] {
  const ids = PERSONA_CONFIGS[persona].resumeProjectIds;
  if (!ids) return getProjectsForPersona(persona);
  return ids
    .map((id) => PROJECTS.find((p) => p.id === id))
    .filter((p): p is Project => p !== undefined);
}

export function getSkillsForPersona(persona: PortfolioPersonaKey): SkillCategory[] {
  return PERSONA_CONFIGS[persona].skills;
}

export function getPrimaryResumeForPersona(persona: PortfolioPersonaKey): ResumeTrack | undefined {
  const id = PERSONA_CONFIGS[persona].primaryResumeId;
  if (!id) return undefined;
  return RESUME_TRACKS.find((track) => track.id === id);
}

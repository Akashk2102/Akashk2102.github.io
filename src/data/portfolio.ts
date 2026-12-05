export type ProjectTrack = "backend" | "fde" | "aiml";

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  track: ProjectTrack;
  trackLabel: string;
  repoUrl: string;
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

export const PROFILE = {
  name: "Akash K",
  headline: "Software Engineer · Distributed Systems, API Integrations & Applied AI",
  tagline:
    "B.Tech CSE Undergraduate (2027 Batch) building concurrency-safe backend systems, production API middleware, and evaluated ML/RAG pipelines.",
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
    description: "Unit & integration test suites across repos",
  },
];

export const RESUME_TRACKS: ResumeTrack[] = [
  {
    id: "sde",
    label: "SDE / Backend Resume",
    shortLabel: "SDE / Backend",
    description: "Distributed Java/Spring Boot, concurrency locks, Kafka & ACID systems",
    href: "/resumes/Akash_K_SDE.pdf",
    filename: "Akash_K_SDE.pdf",
  },
  {
    id: "fde",
    label: "FDE / Integrations Resume",
    shortLabel: "FDE / Integrations",
    description: "FastAPI middleware, OAuth 2.0, HMAC webhooks, async queues & HITL",
    href: "/resumes/Akash_K_FDE.pdf",
    filename: "Akash_K_FDE.pdf",
  },
  {
    id: "aiml",
    label: "AI / ML Resume",
    shortLabel: "AI / ML",
    description: "RAG retrieval, leak-free tabular ML, PyTorch-to-ONNX inference & evals",
    href: "/resumes/Akash_K_AIML.pdf",
    filename: "Akash_K_AIML.pdf",
  },
];

export const PROJECT_TRACKS: { id: "all" | ProjectTrack; label: string; count: number }[] = [
  { id: "all", label: "All", count: 9 },
  { id: "backend", label: "Backend & SDE", count: 3 },
  { id: "fde", label: "API & FDE", count: 3 },
  { id: "aiml", label: "AI / ML & GenAI", count: 3 },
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
      "2-phase concurrency defense: Redis atomic SET NX EX Lua holds (10-min TTL + atomic multi-seat rollback) paired with PostgreSQL SELECT ... FOR UPDATE row locks and unique constraints.",
      "Idempotency-Key header enforcement for safe payment/checkout retries.",
      "Asynchronous ticket dispatch and analytics via Apache Kafka consumers.",
      "Containerized via Docker Compose + Nginx; 22 JUnit 5 / Mockito unit tests across 7 service/Kafka classes.",
    ],
    verifiedMetrics: [
      "22 JUnit 5 / Mockito tests",
      "7 service/Kafka classes",
      "10-min Lua TTL + atomic rollback",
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
      "ACID inventory deduction/restock audit logs, Swagger UI (/swagger-ui.html), and Spring Boot Actuator health/metrics endpoints.",
    ],
    verifiedMetrics: [
      "37 REST endpoints",
      "9 controllers",
      "ACID inventory audit logs",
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
      "Nginx",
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
      "Terminal database dead-letter state (RequestStatus.DEAD) with manual replay, 5 architecture/integration runbooks in docs/, 82 passing Pytest tests, and ruff clean.",
    ],
    verifiedMetrics: [
      "82 passing Pytest tests",
      "3 provider connectors",
      "5 runbooks · ruff clean",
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
      "20 OpenAPI HTTP operations in async FastAPI (SQLAlchemy 2.0), plus Swagger/ReDoc documentation and dashboard routes.",
      "Constant-time Base64 HMAC-SHA256 inbound webhook verification and unique database-enforced provider_message_id idempotency.",
      "Google Gemini structured JSON tool calling (fetch_order_status, create_support_ticket, and HITL approval-gated issue_refund), backed by 36 passing Pytest tests.",
    ],
    verifiedMetrics: [
      "36 passing Pytest tests",
      "20 OpenAPI operations",
      "HITL refund gating",
    ],
    stack: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "PostgreSQL",
      "Gemini API",
      "Pydantic",
      "Pytest",
      "OpenAPI",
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
      "Multi-role customer support platform decoupling RAG + LLM ticket triage into a custom Redis async worker with strict approval controls.",
    problem:
      "Synchronous LLM triage slows ticket ingestion, while unguarded AI drafts risk publishing unverified responses or colliding on concurrent agent edits.",
    architecture: [
      "24 RBAC-protected REST endpoints serving 3 React 18 workspaces (Customer, Agent, Admin).",
      "Custom redis.asyncio job queue (LPUSH/BRPOP), sorted-set exponential backoff retries, Dead Letter Queue (supportops:ai_dlq), and FastAPI BackgroundTasks fallback.",
      "Human-in-the-Loop approval enforced by PostgreSQL CheckConstraint, 409 Conflict idempotency guards, and immutable audit_logs; 26 passing Pytest tests.",
    ],
    verifiedMetrics: [
      "26 passing Pytest tests",
      "24 RBAC endpoints",
      "Redis DLQ + CheckConstraint",
    ],
    stack: [
      "Python",
      "FastAPI",
      "Redis 7",
      "PostgreSQL 16",
      "React 18",
      "RAG",
      "OpenAI / Gemini",
      "Docker",
      "Pytest",
    ],
  },

  // Track 3 — AI / ML & GenAI Research
  {
    id: "p04-algorithmic-diversity",
    title: "P04 — Algorithmic Diversity Retrieval",
    subtitle: "Algorithm-Aware Retrieval for Code Generation",
    track: "aiml",
    trackLabel: "AI / ML & GenAI",
    repoUrl: "https://github.com/Akashk2102/p04-algorithmic-diversity",
    summary:
      "Research pipeline evaluating whether algorithm-aware retrieval improves LLM code generation context over semantic similarity alone.",
    problem:
      "Dense semantic retrieval frequently fills tight prompt token budgets with near-duplicate examples, limiting algorithmic coverage for code generation.",
    architecture: [
      "Processed 2,000 NVIDIA OpenCodeReasoning samples (1,983 unique problem IDs) with zero-leakage GroupShuffleSplit and 19 algorithm families (0.8837 validation Micro F1).",
      "Benchmarked Random, Semantic FAISS (all-MiniLM-L6-v2), MMR, and Algorithm-Aware scoring under a strict 1,500-token budget across 3 seeds (1,200 test queries/method).",
      "Achieved 0.3910 Recall@K & 0.4775 algorithm coverage vs. 0.3279 / 0.3992 semantic FAISS, while reducing redundancy (0.0154 vs 0.4588) and prompt tokens (1,181 vs 1,424); executed via qwen2.5-coder:1.5b (Ollama) in an isolated python -I runner with 13 passing Pytest tests.",
    ],
    verifiedMetrics: [
      "0.3910 Recall@K (vs 0.3279)",
      "0.4775 coverage (vs 0.3992)",
      "13 passing Pytest tests",
    ],
    stack: [
      "Python",
      "Sentence Transformers",
      "FAISS",
      "Qwen2.5-Coder",
      "Ollama",
      "Pandas",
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
      "Tuned XGBoost achieved 0.7869 PR-AUC, 0.9763 ROC-AUC, and 0.8030 F1 (0.9138 precision, 0.8514 Recall @ 1% FPR) on the held-out test set; includes SHAP TreeExplainer, MLflow (9 logged runs + registered model v1), 4 FastAPI endpoints, and 16 passing Pytest tests.",
    ],
    verifiedMetrics: [
      "0.7869 PR-AUC · 0.9763 ROC-AUC",
      "0.8030 F1 · 0.9138 precision",
      "16 passing Pytest tests",
    ],
    stack: [
      "Python",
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
      "Exported ResNet-18 to ONNX Runtime, achieving a 2.34x CPU speedup (29.08 ms → 12.44 ms mean; 80.4 FPS, max_diff = 7e-7).",
      "FastAPI inference service with once-on-startup model loading and eval() / torch.no_grad() mode, React/TS frontend, and 15 passing Pytest tests.",
    ],
    verifiedMetrics: [
      "2.34x CPU speedup",
      "12.44 ms mean · 80.4 FPS",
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
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Languages",
    items: [
      "Java (Core & 21)",
      "Python",
      "C",
      "C++",
      "TypeScript",
      "JavaScript",
      "SQL",
      "Bash",
    ],
  },
  {
    category: "Backend & APIs",
    items: [
      "Spring Boot",
      "Spring Security",
      "JPA/Hibernate",
      "FastAPI",
      "SQLAlchemy",
      "REST APIs",
      "Webhooks (HMAC)",
      "OAuth 2.0",
      "JWT",
      "OpenAPI",
    ],
  },
  {
    category: "Databases, Caching & Queues",
    items: [
      "PostgreSQL",
      "MySQL",
      "Redis (Lua Locks, Rate Limiting, Async Queues, DLQ)",
      "MongoDB",
      "Apache Kafka",
    ],
  },
  {
    category: "AI / ML & GenAI",
    items: [
      "PyTorch",
      "Scikit-learn",
      "XGBoost",
      "Isolation Forest",
      "Sentence Transformers",
      "FAISS",
      "RAG",
      "MMR",
      "SHAP",
      "MLflow",
      "OpenCV",
      "ONNX Runtime",
      "Gemini API",
      "Ollama",
    ],
  },
  {
    category: "Cloud, Testing & DevOps",
    items: [
      "AWS (EC2, S3)",
      "Docker",
      "Linux",
      "Git/GitHub",
      "CI/CD",
      "JUnit 5",
      "Mockito",
      "Pytest",
      "Ruff",
      "Postman",
    ],
  },
  {
    category: "Core CS",
    items: [
      "Data Structures & Algorithms",
      "OOP",
      "System Design",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
      "SDLC",
      "Agile/Scrum",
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
    issuer: "Verified Credential",
    url: "https://drive.google.com/file/d/1nJVuB26m4GPvieGS23xAV8hp00zHsitB/view?usp=sharing",
  },
  {
    title: "Network Fundamentals",
    issuer: "Infosys Springboard",
    date: "Oct 2025",
  },
];

import type { Project } from "@/data/portfolio";

interface ProjectCoverProps {
  project: Project;
  showCaseStudyLink?: boolean;
}

const PREVIEW_META: Record<
  string,
  { windowTitle: string; badge: string; cmd: string; lines: string[] }
> = {
  velocityseat: {
    windowTitle: "velocityseat · concurrency-engine",
    badge: "32 TESTS PASS",
    cmd: "$ ./mvnw test",
    lines: [
      "[redis]     SET NX EX seat hold | 10-min TTL | token-checked release",
      "[postgres]  PESSIMISTIC_WRITE row locks + unique constraints",
      "[junit]     Tests run: 32, Failures: 0, Errors: 0",
    ],
  },
  linksphere: {
    windowTitle: "linksphere · redirect-gateway",
    badge: "22 TESTS PASS",
    cmd: "$ mvn test",
    lines: [
      "[redirect]  HTTP 302 via Redis cache-aside (120 req/min/IP limit)",
      "[async]     click telemetry queued | SHA-256 salted IP hash",
      "[junit]     Tests run: 22, Failures: 0, Errors: 0",
    ],
  },
  shopsphere: {
    windowTitle: "shopsphere · order-ledger",
    badge: "13 TESTS PASS",
    cmd: "$ mvn test",
    lines: [
      "[rbac-jwt]  Customer / Admin roles on 37 REST endpoints",
      "[postgres]  PESSIMISTIC_WRITE lock on inventory updates",
      "[junit]     Tests run: 13, Failures: 0, Errors: 0",
    ],
  },
  integrationhub: {
    windowTitle: "integrationhub · partner-proxy",
    badge: "82 TESTS PASS",
    cmd: "$ pytest -q",
    lines: [
      "[oauth2]    token refresh + Fernet encryption at rest",
      "[hmac]      GitHub, Stripe & Slack signatures verified",
      "[pytest]    82 passed | fixed-window limiter + dead-letter replay",
    ],
  },
  connectflow: {
    windowTitle: "connectflow · webhook-relay",
    badge: "41 TESTS PASS",
    cmd: "$ pytest -q",
    lines: [
      "[verify]    HMAC-SHA256 constant-time signature check",
      "[dedupe]    unique provider_message_id blocks repeat deliveries",
      "[pytest]    41 passed | refunds require human approval",
    ],
  },
  supportops: {
    windowTitle: "supportops · triage-worker",
    badge: "27 TESTS PASS",
    cmd: "$ pytest -q",
    lines: [
      "[retrieve]  top-3 knowledge-base articles -> LLM draft",
      "[queue]     redis.asyncio worker + exponential backoff + DLQ",
      "[pytest]    27 passed | human approval before dispatch",
    ],
  },
  "p04-algorithmic-diversity": {
    windowTitle: "p04-rag · hybrid-reranker",
    badge: "0.7506 R@K",
    cmd: "$ python -m pipelines.run_experiment --config configs/experiment.yaml",
    lines: [
      "[hybrid]    BM25 + FAISS RRF | gold Recall@K: 0.7506",
      "[quality]   gold MRR: 0.8889 | 44.3% less redundancy | 3 seeds",
      "[latency]   mean retrieval + re-rank latency: 6.42 ms",
    ],
  },
  fraudguard: {
    windowTitle: "fraudguard · chronological-ml",
    badge: "0.7869 PR-AUC",
    cmd: "$ python scripts/evaluate_test.py",
    lines: [
      "[split]     strict time-ordered 60/20/20 split",
      "[xgboost]   PR-AUC: 0.7869 | ROC-AUC: 0.9763 | F1: 0.8030",
      "[explain]   SHAP attribution + MLflow tracking | 20 tests pass",
    ],
  },
  "emotix-ai": {
    windowTitle: "emotix-ai · onnx-inference",
    badge: "15 TESTS PASS",
    cmd: "$ python training/benchmark_onnx.py",
    lines: [
      "[vision]    CLAHE + Haar face crop -> ResNet-18",
      "[runtime]   ONNX output matches PyTorch within 1e-6",
      "[pytest]    15 passed | FastAPI inference service",
    ],
  },
  "agent-memory-service": {
    windowTitle: "agent-memory · recall-and-erasure",
    badge: "344 TESTS PASS",
    cmd: "$ docker compose run --rm tests",
    lines: [
      "[recall]    meaning + recency + importance + strength scores",
      "[erasure]   events, embeddings & summaries -> certificate",
      "[pytest]    344 passed | PostgreSQL 16 + pgvector",
    ],
  },
  "harmony-memory": {
    windowTitle: "harmony-memory · retrieval-engine",
    badge: "0.386ms P50",
    cmd: "$ python -m eval.replay --mode live",
    lines: [
      "[hot-read]  FTS5 BM25 + cosine decay -> p50 0.386ms / p95 3.431ms",
      "[replay]    16/16 checkpoints passed | est. $0.00448/user/mo",
      "[wal-store] slot_key supersession + PII guard | 25/25 Pytest OK",
    ],
  },
  "gst-invoice-inbox": {
    windowTitle: "gst-invoice-inbox · pdf-ingestion",
    badge: "99.4% OCR",
    cmd: "$ python -m synthetic.evaluate_accuracy",
    lines: [
      "[ingest]    PyMuPDF + OpenCV deskew/CLAHE + SHA-256 dedup",
      "[benchmark] synthetic set: 100% on 90 PDFs | 99.4% on 60 scans",
      "[pytest]    56 passed | DuckDB SQL register",
    ],
  },
};

export function ProjectCover({ project, showCaseStudyLink = true }: ProjectCoverProps) {
  const preview = PREVIEW_META[project.id] ?? {
    windowTitle: `${project.id} · module`,
    badge: project.trackLabel.toUpperCase(),
    cmd: `$ inspect ${project.id}`,
    lines: project.verifiedMetrics.slice(0, 3),
  };

  return (
    <div className="group relative flex min-h-[210px] w-full flex-col justify-between overflow-hidden border border-[var(--line-strong)] bg-[var(--stage)] transition-colors hover:border-[var(--accent)] sm:aspect-[16/10]">
      {/* Terminal Window Titlebar */}
      <div className="flex items-center justify-between gap-2 border-b border-[var(--line)] bg-[#070707] px-3 py-2 sm:px-3.5 sm:py-2.5">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <span className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
          </span>
          <span className="truncate font-mono text-[9px] uppercase tracking-[0.1em] text-[var(--paper-60)] sm:text-[10px]">
            {preview.windowTitle}
          </span>
        </div>
        <span className="shrink-0 whitespace-nowrap font-mono text-[9px] font-semibold uppercase tracking-[0.1em] text-[var(--accent)] sm:text-[10px]">
          • {preview.badge}
        </span>
      </div>

      {/* Live Terminal / Metric Body */}
      <div className="relative flex flex-1 flex-col justify-between p-3.5 font-mono text-[10px] leading-relaxed sm:p-4 sm:text-[11px]">
        <div
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(242,242,238,0.2) 1px, transparent 0)",
            backgroundSize: "16px 16px",
          }}
        />
        <div className="relative z-10 space-y-2">
          <div className="break-all text-[var(--accent)]">{preview.cmd}</div>
          <div className="space-y-1.5 text-[var(--paper-80)]">
            {preview.lines.map((line) => (
              <div key={line} className="break-words">
                {line}
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 mt-3 flex items-center justify-between border-t border-[var(--line)] pt-2 text-[9px] uppercase tracking-[0.12em] text-[var(--paper-40)] sm:text-[10px]">
          <span>{project.trackLabel}</span>
          {showCaseStudyLink && (
            <span className="text-[var(--paper-60)] group-hover:text-[var(--accent)]">
              Open Case Study →
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

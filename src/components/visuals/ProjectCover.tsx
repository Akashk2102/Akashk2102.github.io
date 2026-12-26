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
    cmd: "$ ./mvnw test && kubectl get hpa",
    lines: [
      "[redis-lua] SET seat:A14 PX 600000 NX -> ACQUIRED",
      "[postgres]  SELECT ... FOR UPDATE -> tx committed (0 races)",
      "[kafka]     dispatched ticket.issued.v1 | /actuator/prometheus UP",
    ],
  },
  linksphere: {
    windowTitle: "linksphere · redirect-gateway",
    badge: "3.52T CODES",
    cmd: "$ curl -I https://ls.local/7xK9pQ2",
    lines: [
      "HTTP/1.1 302 Found | Cache-Hit: redis (120 req/min limit)",
      "[async]     click telemetry queued | SHA-256 salted IP hashed",
      "[postgres]  atomic counter incremented | fail-open healthy",
    ],
  },
  shopsphere: {
    windowTitle: "shopsphere · order-ledger",
    badge: "ACID SAFE",
    cmd: "$ pytest tests/test_checkout_concurrency.py",
    lines: [
      "[rbac-jwt]  verified merchant & customer claims",
      "[postgres]  SELECT ... FOR UPDATE prevented negative inventory",
      "[redis]     catalog & cart keyspace invalidated cleanly",
    ],
  },
  integrationhub: {
    windowTitle: "integrationhub · partner-proxy",
    badge: "37 TESTS PASS",
    cmd: "$ pytest tests/test_webhook_hmac_replay.py",
    lines: [
      "[oauth2]    token refresh + AES-Fernet KMS encrypted at rest",
      "[hmac]      X-Signature-256 + Idempotency-Key replay blocked",
      "[resilience] token-bucket limiter + circuit-breaker backoff OK",
    ],
  },
  connectflow: {
    windowTitle: "connectflow · webhook-relay",
    badge: "ZERO-DUP",
    cmd: "$ uvicorn app.main:app --worker arq",
    lines: [
      "[verify]    HMAC-SHA256 signature valid + 5m skew guard passed",
      "[queue]     exponential jitter retry -> 0 duplicate deliveries",
      "[postgres]  audit cursor & dead-letter inspectable in UI",
    ],
  },
  supportops: {
    windowTitle: "supportops · rag-triage-worker",
    badge: "HITL GUARDED",
    cmd: "$ pytest tests/test_triage_dlq.py",
    lines: [
      "[rag]       top-k context retrieved -> Pydantic JSON valid",
      "[queue]     redis.asyncio worker + exponential backoff + DLQ",
      "[postgres]  human-in-the-loop approval required before dispatch",
    ],
  },
  "p04-algorithmic-diversity": {
    windowTitle: "p04-rag · hybrid-reranker",
    badge: "0.7506 R@K",
    cmd: "$ python benchmark_retrieval.py --fusion rrf --mmr",
    lines: [
      "[hybrid]    BM25 + FAISS RRF | Gold Recall@K: 0.7506",
      "[quality]   nDCG@K: 0.8888 (multi-seed eval suite verified)",
      "[latency]   mean retrieval + re-rank latency: 6.42 ms",
    ],
  },
  fraudguard: {
    windowTitle: "fraudguard · chronological-ml",
    badge: "0.9763 AUC",
    cmd: "$ python evaluate_chronological.py --explainer shap",
    lines: [
      "[split]     strict time-ordered split | SMOTE inside CV only",
      "[xgb+shap]  ROC-AUC: 0.9763 | PR-AUC & SHAP attribution logged",
      "[mlflow]    duckdb feature lineage + deterministic artifact stored",
    ],
  },
  "emotix-ai": {
    windowTitle: "emotix-ai · onnx-inference",
    badge: "2.34X CPU",
    cmd: "$ python bench_onnx_cpu.py --model resnet18",
    lines: [
      "[vision]    CLAHE + Haar face crop -> ResNet-18 exported to ONNX",
      "[runtime]   ONNX CPU throughput: 2.34x speedup vs PyTorch eager",
      "[fastapi]   /predict + confidence telemetry ready",
    ],
  },
  "harmony-memory": {
    windowTitle: "harmony-memory · retrieval-engine",
    badge: "0.386ms P50",
    cmd: "$ python -m eval.replay --mode live",
    lines: [
      "[hot-read]  FTS5 BM25 + cosine decay -> p50 0.386ms / p95 3.431ms",
      "[replay]    16/16 checkpoints passed | $0.00448/user/mo unit cost",
      "[wal-store] slot_key supersession + PII guard | 25/25 Pytest OK",
    ],
  },
  "gst-invoice-inbox": {
    windowTitle: "gst-invoice-inbox · pdf-ingestion",
    badge: "99.4% OCR",
    cmd: "$ python -m synthetic.evaluate_accuracy",
    lines: [
      "[ingest]    PyMuPDF + OpenCV deskew/CLAHE + SHA-256 deduplication",
      "[benchmark] 100.0% (90 text PDFs) | 99.4% (+30.9 pp) on 60 scans",
      "[schema]    SQLAlchemy 2.0 Postgres-ready + DuckDB SQL register",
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

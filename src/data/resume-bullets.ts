/** Short, result-first resume bullets keyed by project id. Facts mirror `PROJECTS` in portfolio.ts. */
export const RESUME_BULLETS: Record<string, readonly string[]> = {
  velocityseat: [
    "Prevents double-bookings with atomic Redis seat holds (10-min TTL, multi-seat rollback) backed by PostgreSQL row locks and unique constraints.",
    "Makes payment retries safe with Idempotency-Key enforcement; dispatches tickets asynchronously through Kafka.",
    "Ships with 32 passing JUnit 5 / Mockito tests, GitHub Actions CI, Prometheus metrics, and Kubernetes manifests.",
  ],
  linksphere: [
    "Keeps redirects available when Redis is down through cache-aside reads that fall back to PostgreSQL.",
    "Limits abuse with sliding-window rate limits (120 redirects/min/IP) and records clicks asynchronously with salted IP hashing.",
    "Verified by 22 passing JUnit 5 unit and integration tests.",
  ],
  shopsphere: [
    "Delivers 37 REST endpoints secured with Spring Security JWT and Customer/Admin access control.",
    "Keeps stock traceable with ACID inventory audit logs and a simulated payment webhook flow; 13 passing JUnit tests.",
  ],
  integrationhub: [
    "Connects GitHub, Stripe, and Slack through OAuth 2.0 with encrypted tokens and proactive refresh.",
    "Rejects forged webhooks with constant-time HMAC verification and maps payloads in both directions.",
    "Recovers failed requests through a dead-letter state with manual replay; 82 passing Pytest tests.",
  ],
  connectflow: [
    "Blocks forged and duplicate webhooks with HMAC-SHA256 verification and database-enforced idempotency.",
    "Requires human approval before LLM tool calls can issue refunds; 41 passing Pytest tests.",
  ],
  supportops: [
    "Moves LLM ticket triage out of the request path with a custom Redis async worker, backoff retries, and a dead-letter queue.",
    "Enforces human approval of AI drafts with a PostgreSQL constraint and immutable audit logs.",
    "Serves 3 React workspaces from 24 REST endpoints with role-based access; 27 passing Pytest tests.",
  ],
  "p04-algorithmic-diversity": [
    "Cut retrieval redundancy by 44.3% while reaching 0.7506 gold Recall@K at 6.42 ms per query.",
    "Fused BM25 and FAISS with a diversity re-ranker, benchmarked across 6 strategies and 3 seeds.",
    "Prevented train/test overlap with problem-level splits; 19 passing Pytest tests.",
  ],
  fraudguard: [
    "Reached 0.7869 PR-AUC and 0.9763 ROC-AUC on a held-out test set with tuned XGBoost.",
    "Prevented data leakage with a strict chronological split of 283,726 transactions and preprocessing fitted inside CV folds only.",
    "Serves predictions through FastAPI with SHAP explanations and MLflow tracking; 20 passing Pytest tests.",
  ],
  "emotix-ai": [
    "Exported a ResNet-18 pipeline to ONNX Runtime with outputs matching PyTorch to within 1e-6.",
    "Serves 7-class predictions through FastAPI with lighting normalization; 15 passing Pytest tests.",
  ],
  "agent-memory-service": [
    "Built an async memory service on PostgreSQL 16 and pgvector that explains every recall with separate meaning, recency, importance, and strength scores.",
    "Erases a person's events, embeddings, and summaries in one transaction and issues a hashed Deletion Certificate.",
    "Raised right-memory-first accuracy from 68.8% to 77.5% on 160 synthetic-data questions; 344 passing Pytest tests.",
  ],
  "harmony-memory": [
    "Achieved 0.386 ms p50 and 3.431 ms p95 hybrid retrieval with no LLM call on the read path.",
    "Kept estimated cost to $0.0045/user/month by moving LLM extraction to a policy-gated async path.",
    "Passed 16/16 live replay checkpoints and 25 Pytest tests, with PII and opt-out guardrails.",
  ],
  "gst-invoice-inbox": [
    "Reached 100% exact field accuracy on 90 synthetic text PDFs and 99.4% OCR accuracy on 60 degraded scans.",
    "Improved OCR accuracy by 30.9 points with OpenCV deskew, denoise, and contrast preprocessing.",
    "Isolates data by client and financial year, with SHA-256 deduplication; 56 passing Pytest tests.",
  ],
};

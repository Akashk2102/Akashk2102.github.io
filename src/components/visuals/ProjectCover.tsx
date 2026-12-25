import type { ProjectTrack } from "@/data/portfolio";

interface ProjectCoverProps {
  id: string;
  track: ProjectTrack;
  indexLabel: string;
}

export function ProjectCover({ id, track, indexLabel }: ProjectCoverProps) {
  return (
    <div className="relative h-44 w-full overflow-hidden border border-[var(--line)] bg-[var(--stage)]">
      {/* Subtle coordinate dot matrix */}
      <div
        className="absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(242,242,238,0.22) 1px, transparent 0)",
          backgroundSize: "16px 16px",
        }}
      />

      {/* Top left wireframe index & module key */}
      <div className="relative z-10 flex items-center justify-between border-b border-[var(--line)] bg-[var(--ink)]/75 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--paper-60)]">
        <span>SYS://{id}</span>
        <span className="text-[var(--accent)]">{indexLabel}</span>
      </div>

      {/* Track-specific technical vector schematic */}
      <div className="relative z-10 flex h-[calc(100%-29px)] items-center justify-center p-4">
        {track === "backend" && (
          <svg
            viewBox="0 0 320 110"
            className="h-full w-full max-w-[280px] text-[var(--paper)]"
            aria-hidden="true"
          >
            <g stroke="currentColor" strokeOpacity="0.22" strokeWidth="1" fill="none">
              <line x1="56" y1="55" x2="132" y2="30" />
              <line x1="56" y1="55" x2="132" y2="80" />
              <line x1="188" y1="30" x2="264" y2="55" />
              <line x1="188" y1="80" x2="264" y2="55" />
              <line x1="160" y1="42" x2="160" y2="68" strokeDasharray="3 3" />
            </g>
            <g fontFamily="var(--font-mono)" fontSize="9" fill="currentColor">
              <rect x="16" y="40" width="52" height="30" fill="#050505" stroke="currentColor" strokeOpacity="0.45" />
              <text x="42" y="58" textAnchor="middle">CLIENT</text>

              <rect x="122" y="15" width="76" height="28" fill="#050505" stroke="var(--accent)" />
              <text x="160" y="33" textAnchor="middle" fill="var(--accent)">LUA LOCK</text>

              <rect x="122" y="67" width="76" height="28" fill="#050505" stroke="currentColor" strokeOpacity="0.45" />
              <text x="160" y="85" textAnchor="middle">ACID DB</text>

              <rect x="252" y="40" width="52" height="30" fill="#050505" stroke="currentColor" strokeOpacity="0.45" />
              <text x="278" y="58" textAnchor="middle">KAFKA</text>
            </g>
          </svg>
        )}

        {track === "fde" && (
          <svg
            viewBox="0 0 320 110"
            className="h-full w-full max-w-[280px] text-[var(--paper)]"
            aria-hidden="true"
          >
            <g stroke="currentColor" strokeOpacity="0.25" strokeWidth="1" fill="none">
              <path d="M24 55 H108" />
              <path d="M168 55 H296" />
              <path d="M138 24 V86" strokeDasharray="2 3" />
              <circle cx="138" cy="55" r="26" stroke="var(--accent)" strokeOpacity="0.65" />
            </g>
            <g fontFamily="var(--font-mono)" fontSize="9" fill="currentColor">
              <rect x="16" y="39" width="66" height="32" fill="#050505" stroke="currentColor" strokeOpacity="0.45" />
              <text x="49" y="58" textAnchor="middle">WEBHOOK</text>

              <rect x="106" y="39" width="64" height="32" fill="#050505" stroke="var(--accent)" />
              <text x="138" y="58" textAnchor="middle" fill="var(--accent)">HMAC/DLQ</text>

              <rect x="218" y="39" width="84" height="32" fill="#050505" stroke="currentColor" strokeOpacity="0.45" />
              <text x="260" y="58" textAnchor="middle">HITL / API</text>
            </g>
          </svg>
        )}

        {track === "aiml" && (
          <svg
            viewBox="0 0 320 110"
            className="h-full w-full max-w-[280px] text-[var(--paper)]"
            aria-hidden="true"
          >
            <g stroke="currentColor" strokeOpacity="0.25" strokeWidth="1" fill="none">
              <polyline points="20,86 68,68 112,72 156,36 206,44 252,20 300,26" stroke="var(--accent)" strokeWidth="1.5" />
              <line x1="20" y1="86" x2="300" y2="86" strokeOpacity="0.3" />
              <line x1="156" y1="14" x2="156" y2="94" strokeDasharray="3 3" />
            </g>
            <g fill="var(--accent)">
              <rect x="65" y="65" width="6" height="6" />
              <rect x="153" y="33" width="6" height="6" />
              <rect x="249" y="17" width="6" height="6" />
            </g>
            <g fontFamily="var(--font-mono)" fontSize="9" fill="currentColor" fillOpacity="0.72">
              <text x="22" y="24">INDEX // BM25 + FAISS + ONNX</text>
              <text x="22" y="100">EVAL PIPELINE VERIFIED</text>
            </g>
          </svg>
        )}
      </div>

      {/* Corner crosshair */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1.5 right-2 font-mono text-[10px] text-[var(--paper-40)]"
      >
        +
      </span>
    </div>
  );
}

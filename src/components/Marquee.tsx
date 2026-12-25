const MARQUEE_WORDS = [
  "JAVA 21",
  "SPRING BOOT 3",
  "APACHE KAFKA",
  "POSTGRESQL",
  "REDIS LUA",
  "FASTAPI",
  "OAUTH 2.0",
  "PYTORCH & ONNX",
  "HYBRID RAG (FAISS)",
  "KUBERNETES",
  "PROMETHEUS",
  "TENSORPASS OSS",
];

function MarqueeRow({ reverse = false }: { reverse?: boolean }) {
  const repeated = [...MARQUEE_WORDS, ...MARQUEE_WORDS];
  return (
    <div
      className={`flex w-max items-center ${
        reverse ? "animate-marquee-right" : "animate-marquee-left"
      }`}
    >
      {repeated.map((word, idx) => (
        <span key={`${word}-${idx}`} className="flex items-center">
          <span
            className={`display-heading px-5 text-4xl sm:text-6xl ${
              reverse ? "text-hollow" : "text-[var(--paper)]"
            }`}
          >
            {word}
          </span>
          <span className="font-mono text-lg text-[var(--accent)]" aria-hidden="true">
            ✳
          </span>
        </span>
      ))}
    </div>
  );
}

export function Marquee() {
  return (
    <section
      aria-label="Engineering disciplines ticker"
      className="marquee-wrapper overflow-hidden border-b border-[var(--line)] bg-[var(--stage)] py-6"
    >
      <div className="space-y-2 overflow-hidden">
        <MarqueeRow />
        <MarqueeRow reverse />
      </div>
      <p className="mt-4 px-4 text-center font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--paper-60)]">
        Distributed backends, resilient API middleware, and evaluated AI systems.
      </p>
    </section>
  );
}

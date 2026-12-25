const MARQUEE_WORDS = [
  "JAVA 21",
  "SPRING BOOT 3",
  "APACHE KAFKA",
  "POSTGRESQL",
  "REDIS LUA LOCKS",
  "PYTHON & FASTAPI",
  "OAUTH 2.0",
  "PYTORCH & ONNX",
  "HYBRID RAG (FAISS)",
  "KUBERNETES",
  "DOCKER",
  "PROMETHEUS",
  "PLAYWRIGHT",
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
          <span className="display-heading px-5 text-3xl text-[var(--paper-80)] sm:text-5xl">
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
      className="marquee-wrapper overflow-hidden border-b border-[var(--line)] bg-[var(--stage)] py-5"
    >
      <div className="space-y-2 overflow-hidden">
        <MarqueeRow />
        <MarqueeRow reverse />
      </div>
    </section>
  );
}

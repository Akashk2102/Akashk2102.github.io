"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { useRouter } from "next/navigation";
import { X, Terminal as TerminalIcon } from "lucide-react";
import {
  CERTIFICATIONS,
  EDUCATION,
  OPEN_SOURCE,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
} from "@/data/portfolio";
import { useTerminal } from "@/lib/terminal-context";

interface TerminalLine {
  id: number;
  kind: "input" | "output" | "accent" | "error";
  text: string;
}

const AVAILABLE_COMMANDS = [
  "help",
  "whoami",
  "ls",
  "cat profile.txt",
  "cat opensource.log",
  "cat certs.txt",
  "skills",
  "resumes",
  "open",
  "accent green",
  "accent cyan",
  "clear",
];

export function TerminalModal() {
  const router = useRouter();
  const { isOpen, queuedCommand, closeTerminal, clearQueuedCommand } = useTerminal();
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      id: 1,
      kind: "accent",
      text: "AKASH-OS v2.0.27 — Interactive Engineering Shell (type `help` or `Tab` to autocomplete)",
    },
    {
      id: 2,
      kind: "output",
      text: "Tracks: Distributed Systems · API Integrations · Applied AI | Host: Bengaluru, IN",
    },
  ]);

  const nextId = useRef(3);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const appendLines = (items: Omit<TerminalLine, "id">[]) => {
    setLines((prev) => [
      ...prev,
      ...items.map((item) => ({ ...item, id: nextId.current++ })),
    ]);
  };

  const executeCommand = useMemo(
    () => (rawCommand: string) => {
      const trimmed = rawCommand.trim();
      if (!trimmed) return;

      appendLines([{ kind: "input", text: `akash@bengaluru:~$ ${trimmed}` }]);
      setHistory((prev) => [trimmed, ...prev.slice(0, 29)]);
      setHistoryIndex(-1);

      const lower = trimmed.toLowerCase();
      const [cmd, ...rest] = lower.split(/\s+/);
      const arg = rest.join(" ");

      if (cmd === "clear") {
        setLines([]);
        return;
      }

      const btech = EDUCATION[0];

      if (cmd === "help" || cmd === "?") {
        appendLines([
          { kind: "accent", text: "AVAILABLE COMMANDS:" },
          { kind: "output", text: "  whoami                Identity, batch, CGPA, focus" },
          { kind: "output", text: `  ls [projects]         List all ${PROJECTS.length} systems & files` },
          { kind: "output", text: "  cat profile.txt       Education & key contact" },
          { kind: "output", text: "  cat opensource.log    TensorPass PR #700 & Issue #704" },
          { kind: "output", text: "  cat certs.txt         Verified AWS & Infosys credentials" },
          { kind: "output", text: "  cat projects/<id>     Inspect project architecture (e.g. harmony-memory)" },
          { kind: "output", text: "  skills                List engineering domains" },
          { kind: "output", text: "  resumes               Show tailored web resumes (/resume, /p1-p4/resume)" },
          { kind: "output", text: "  open <target>         Navigate: <slug>, p1..p4, resume, github" },
          { kind: "output", text: "  accent <green|cyan>   Switch signature phosphor color" },
          { kind: "output", text: "  clear                 Clear terminal buffer" },
        ]);
        return;
      }

      if (cmd === "whoami") {
        appendLines([
          { kind: "accent", text: `${PROFILE.name} — ${PROFILE.headline}` },
          { kind: "output", text: `${btech.institution} · ${btech.period} · ${btech.score}` },
          { kind: "output", text: `Location: ${PROFILE.location} | Email: ${PROFILE.email}` },
        ]);
        return;
      }

      if (cmd === "ls") {
        if (!arg || arg === "projects" || arg === "projects/") {
          appendLines([
            { kind: "accent", text: `FILES & REPOSITORIES (${PROJECTS.length} systems):` },
            { kind: "output", text: "  profile.txt   opensource.log   certs.txt   resumes/" },
            ...PROJECTS.map((p) => ({
              kind: "output" as const,
              text: `  projects/${p.id.padEnd(28)} [${p.trackLabel}]`,
            })),
          ]);
        } else {
          appendLines([{ kind: "error", text: `ls: cannot access '${arg}': No such directory` }]);
        }
        return;
      }

      if (cmd === "cat") {
        if (arg === "profile.txt") {
          appendLines([
            { kind: "accent", text: "--- profile.txt ---" },
            { kind: "output", text: `Name:       ${PROFILE.name}` },
            { kind: "output", text: `Degree:     ${btech.degree}` },
            { kind: "output", text: `University: ${btech.institution} (${btech.period})` },
            { kind: "output", text: `Standing:   ${btech.score}` },
            { kind: "output", text: `GitHub:     ${PROFILE.github}` },
            { kind: "output", text: `LinkedIn:   ${PROFILE.linkedin}` },
          ]);
          return;
        }
        if (arg === "opensource.log") {
          appendLines([
            { kind: "accent", text: "--- External Open Source Contributions ---" },
            ...OPEN_SOURCE.flatMap((o) => [
              { kind: "output" as const, text: `${o.title} (${o.status})` },
              { kind: "output" as const, text: `  ${o.summary}` },
              { kind: "accent" as const, text: `  PR: ${o.prUrl}` },
            ]),
          ]);
          return;
        }
        if (arg === "certs.txt") {
          appendLines([
            { kind: "accent", text: "--- Verified Certifications ---" },
            ...CERTIFICATIONS.map((c) => ({
              kind: "output" as const,
              text: `• ${c.title} — ${c.issuer} (${c.date ?? "Verified"})`,
            })),
          ]);
          return;
        }
        const slug = arg.replace(/^projects\//, "");
        const proj = PROJECTS.find((p) => p.id.toLowerCase() === slug);
        if (proj) {
          appendLines([
            { kind: "accent", text: `${proj.title} — ${proj.subtitle}` },
            { kind: "output", text: `Track:   ${proj.trackLabel}` },
            { kind: "output", text: `Problem: ${proj.problem}` },
            ...proj.verifiedMetrics.map((m) => ({ kind: "accent" as const, text: `  ✓ ${m}` })),
            { kind: "output", text: `Repo:    ${proj.repoUrl ?? "private"}` },
            { kind: "output", text: `Tip: run 'open ${proj.id}' to view the full case study page.` },
          ]);
          return;
        }
        appendLines([{ kind: "error", text: `cat: ${arg || "<missing file>"}: No such file` }]);
        return;
      }

      if (cmd === "skills") {
        appendLines(
          SKILL_CATEGORIES.map((s) => ({
            kind: "output" as const,
            text: `[${s.category}] ${s.items.join(" · ")}`,
          }))
        );
        return;
      }

      if (cmd === "resumes") {
        appendLines([
          { kind: "accent", text: "WEB RESUMES (in browser — run 'open resume' or 'open p4/resume'):" },
          { kind: "output", text: "  COMBINED  -> /resume/     (Flagship projects & combined core stack)" },
          { kind: "output", text: "  SDE       -> /p1/resume/  (Distributed Java/Spring Boot & ACID)" },
          { kind: "output", text: "  FDE       -> /p2/resume/  (FastAPI, OAuth 2.0, HMAC & HITL)" },
          { kind: "output", text: "  AI / ML   -> /p3/resume/  (Hybrid RAG, XGBoost & ONNX)" },
          { kind: "output", text: "  MEMORY    -> /p4/resume/  (Harmony Memory, Vector DB & PDF Ingestion)" },
        ]);
        return;
      }

      if (cmd === "accent") {
        if (arg === "cyan" || arg === "blue") {
          document.documentElement.dataset.accent = "cyan";
          appendLines([{ kind: "accent", text: "Accent phosphor switched to Systems Cyan (#38bdf8)." }]);
        } else {
          document.documentElement.dataset.accent = "emerald";
          appendLines([{ kind: "accent", text: "Accent phosphor switched to Terminal Emerald (#3dff8f)." }]);
        }
        return;
      }

      if (cmd === "open") {
        if (arg === "github") {
          window.open(PROFILE.github, "_blank", "noopener,noreferrer");
          appendLines([{ kind: "accent", text: `Opening ${PROFILE.github}...` }]);
          return;
        }
        if (arg === "linkedin") {
          window.open(PROFILE.linkedin, "_blank", "noopener,noreferrer");
          appendLines([{ kind: "accent", text: `Opening ${PROFILE.linkedin}...` }]);
          return;
        }
        if (arg === "resume") {
          closeTerminal();
          router.push("/resume/");
          return;
        }
        if (arg === "projects") {
          closeTerminal();
          router.push("/projects/");
          return;
        }
        if (arg === "p1/resume" || arg === "p2/resume" || arg === "p3/resume" || arg === "p4/resume") {
          closeTerminal();
          router.push(`/${arg}/`);
          return;
        }
        if (arg === "p1" || arg === "p2" || arg === "p3" || arg === "p4") {
          closeTerminal();
          router.push(`/${arg}/`);
          return;
        }
        const slug = arg.replace(/^projects\//, "");
        const proj = PROJECTS.find((p) => p.id.toLowerCase() === slug);
        if (proj) {
          closeTerminal();
          router.push(`/projects/${proj.id}/`);
          return;
        }
        appendLines([{ kind: "error", text: `open: unknown target '${arg}'. Try: harmony-memory, velocityseat, p1..p4, resume, github` }]);
        return;
      }

      appendLines([
        {
          kind: "error",
          text: `zsh: command not found: ${cmd}. Type 'help' for available commands.`,
        },
      ]);
    },
    [closeTerminal, router]
  );

  useEffect(() => {
    if (!isOpen) return;
    const focusTimer = window.setTimeout(() => {
      if (queuedCommand) {
        executeCommand(queuedCommand);
        clearQueuedCommand();
      }
      inputRef.current?.focus();
    }, 10);

    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") {
        closeTerminal();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, queuedCommand, executeCommand, clearQueuedCommand, closeTerminal]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    executeCommand(input);
    setInput("");
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const next = Math.min(history.length - 1, historyIndex + 1);
      setHistoryIndex(next);
      setInput(history[next]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        const next = historyIndex - 1;
        setHistoryIndex(next);
        setInput(history[next]);
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const val = input.trim().toLowerCase();
      if (!val) return;
      const candidates = [
        ...AVAILABLE_COMMANDS,
        ...PROJECTS.map((p) => `cat projects/${p.id}`),
        ...PROJECTS.map((p) => `open ${p.id}`),
      ];
      const match = candidates.find((c) => c.startsWith(val));
      if (match) setInput(match);
    }
  };

  return (
    <div
      id="akash-terminal"
      role="dialog"
      aria-modal="true"
      aria-label="Interactive Engineering Terminal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
      onClick={closeTerminal}
    >
      <div
        className="flex h-[min(78vh,620px)] w-full max-w-4xl flex-col border border-[var(--line-strong)] bg-[var(--ink)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[var(--line)] bg-[var(--panel)] px-4 py-2.5">
          <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.12em] text-[var(--paper-80)]">
            <TerminalIcon className="h-3.5 w-3.5 text-[var(--accent)]" />
            <span>akash@bengaluru:~/portfolio</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--paper-40)] sm:inline">
              TAB autocomplete · ESC close
            </span>
            <button
              type="button"
              onClick={closeTerminal}
              aria-label="Close terminal"
              className="flex h-7 w-7 items-center justify-center border border-[var(--line)] text-[var(--paper-60)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          onClick={() => inputRef.current?.focus()}
          className="flex-1 space-y-1.5 overflow-y-auto p-4 font-mono text-xs leading-relaxed sm:p-5 sm:text-[13px]"
        >
          {lines.map((line) => (
            <div
              key={line.id}
              className={
                line.kind === "input"
                  ? "pt-1.5 text-[var(--paper)]"
                  : line.kind === "accent"
                  ? "text-[var(--accent)]"
                  : line.kind === "error"
                  ? "text-rose-400"
                  : "whitespace-pre-wrap text-[var(--paper-80)]"
              }
            >
              {line.text}
            </div>
          ))}
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 border-t border-[var(--line)] bg-[var(--stage)] px-4 py-3 font-mono text-xs sm:text-[13px]"
        >
          <span className="shrink-0 text-[var(--accent)]">akash@bengaluru:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="type 'help', 'ls', or 'cat opensource.log'..."
            aria-label="Terminal command input"
            className="w-full bg-transparent text-[var(--paper)] placeholder:text-[var(--paper-40)] focus:outline-none"
            autoComplete="off"
            spellCheck={false}
          />
        </form>
      </div>
    </div>
  );
}

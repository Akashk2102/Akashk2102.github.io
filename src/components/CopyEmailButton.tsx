"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

interface CopyEmailButtonProps {
  variant?: "icon" | "pill";
}

export function CopyEmailButton({ variant = "pill" }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = PROFILE.email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const baseClass =
    variant === "icon"
      ? "inline-flex h-11 items-center gap-2 border border-[var(--line-strong)] bg-[var(--ink)] px-3.5 font-mono text-xs uppercase tracking-[0.1em] text-[var(--paper-80)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
      : "inline-flex h-11 items-center gap-2 border border-[var(--line-strong)] bg-[var(--ink)] px-4 font-mono text-xs uppercase tracking-[0.1em] text-[var(--paper-80)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]";

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? "Email copied to clipboard" : `Copy ${PROFILE.email}`}
      title={copied ? "Copied!" : `Copy ${PROFILE.email}`}
      className={baseClass}
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
          <span className="text-[var(--accent)]">Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Copy Email</span>
        </>
      )}
    </button>
  );
}

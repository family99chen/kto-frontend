"use client";

import { useState } from "react";
import type { MatchReason } from "@/lib/types";

export function MatchReasons({ reasons }: { reasons: MatchReason[] }) {
  const [open, setOpen] = useState(false);
  if (reasons.length === 0) return null;

  return (
    <div className="mt-2">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="text-xs tracking-wide text-accent underline-offset-2 hover:underline"
        aria-expanded={open}
      >
        {open ? "Hide match reasons" : "Why this match"}
      </button>
      <div
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <ul className="overflow-hidden pt-2 text-sm text-muted">
          {reasons.map((reason) => (
            <li key={reason.label} className="border-l border-accent/40 pl-3 py-1">
              <span className="text-ink-soft">{reason.label}</span>
              <span className="mx-1.5 text-line-strong">·</span>
              {reason.detail}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

import * as React from "react";
import { cn } from "../lib/utils";

/**
 * The Empty Shelf — an empty state staged as a library shelf
 * with nothing on it yet. Most empty states use one generic
 * illustration and one vague line for four different situations.
 * This one names the cause — first use, no results, all cleared,
 * or blocked — because each needs different words and a different
 * next step. The ghost spines show what will live here and are
 * labeled as a sample, never passed off as your data. One primary
 * action, one quiet way out. Flat shelf oak, ink, one stamp red.
 * Static, except the working.
 */

export type EmptyShelfKind = "first-use" | "no-results" | "cleared" | "blocked";

export interface EmptyShelfCopy {
  /** printed on the shelf label, e.g. "SHELF 04 · PROJECTS" */
  shelfMark: string;
  heading: string;
  /** why it is empty, in plain words */
  reason: string;
  /** the one action that fills it */
  actionLabel: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export interface EmptyShelfProps {
  kicker?: string;
  /** which kind of empty this is; the demo tabs switch it */
  kind?: EmptyShelfKind;
  /** override the copy for any kind */
  copy?: Partial<Record<EmptyShelfKind, Partial<EmptyShelfCopy>>>;
  /** ghost preview labels — shown dashed and labeled SAMPLE */
  preview?: string[];
  /** called with the kind when the primary action is pressed */
  onAction?: (kind: EmptyShelfKind) => void;
  /** show the four-kind switcher (turn off in production) */
  showKindSwitcher?: boolean;
  footnote?: string;
  className?: string;
}

const KIND_LABELS: Record<EmptyShelfKind, string> = {
  "first-use": "First use",
  "no-results": "No results",
  cleared: "All cleared",
  blocked: "Blocked",
};

const DEFAULT_COPY: Record<EmptyShelfKind, EmptyShelfCopy> = {
  "first-use": {
    shelfMark: "Shelf 04 · Projects",
    heading: "Nothing on this shelf yet.",
    reason:
      "This is where your projects will live. It is empty because you have not made one — not because anything is broken.",
    actionLabel: "Create your first project",
    secondaryLabel: "or start from a template",
    secondaryHref: "#templates",
  },
  "no-results": {
    shelfMark: "Shelf 04 · Projects",
    heading: "Nothing matches that search.",
    reason:
      "Your projects are still here — the search and filters you picked just exclude all of them. Widen the net and they come back.",
    actionLabel: "Clear search and filters",
    secondaryLabel: "or check the spelling",
    secondaryHref: "#search-tips",
  },
  cleared: {
    shelfMark: "Shelf 04 · Projects",
    heading: "Shelf cleared. That was the point.",
    reason:
      "Everything that was here is done or filed away. An empty shelf after finished work is a result, not a problem.",
    actionLabel: "Start the next project",
    secondaryLabel: "or look at what you finished",
    secondaryHref: "#archive",
  },
  blocked: {
    shelfMark: "Shelf 04 · Projects",
    heading: "This shelf is locked, not empty.",
    reason:
      "There may be projects here, but your account does not have access to them yet. Nothing was deleted — you just cannot see it from here.",
    actionLabel: "Request access",
    secondaryLabel: "or ask a workspace admin",
    secondaryHref: "#admins",
  },
};

const DEFAULT_PREVIEW = ["Quarterly report", "Website rebuild", "Hiring plan"];

export function EmptyShelf({
  kicker = "Empty state · a library shelf",
  kind: initialKind = "first-use",
  copy,
  preview = DEFAULT_PREVIEW,
  onAction,
  showKindSwitcher = true,
  footnote = "The dashed spines are a sample of what belongs here, labeled as one. They are not your data, and they never pretend to be.",
  className,
}: EmptyShelfProps) {
  const [kind, setKind] = React.useState<EmptyShelfKind>(initialKind);
  const active: EmptyShelfCopy = { ...DEFAULT_COPY[kind], ...copy?.[kind] };

  return (
    <section
      aria-label="Empty state"
      className={cn(
        "bg-[#f3ead8] px-6 py-14 text-[#241c10] dark:bg-[#1d1810] dark:text-[#f0e6d2]",
        className,
      )}
    >
      <div className="mx-auto max-w-3xl">
        <p className="flex flex-wrap items-baseline justify-between gap-3 border-b-2 border-current pb-3 font-mono text-xs uppercase tracking-[0.2em]">
          <span>{kicker}</span>
          <span className="-rotate-2 border-2 border-[#a63a2a] px-2 py-0.5 font-bold text-[#a63a2a] dark:border-[#e07a63] dark:text-[#e07a63]">
            Cause named
          </span>
        </p>

        {showKindSwitcher && (
          <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Kind of empty">
            {(Object.keys(KIND_LABELS) as EmptyShelfKind[]).map((k) => (
              <button
                key={k}
                type="button"
                role="tab"
                aria-selected={kind === k}
                onClick={() => setKind(k)}
                className={cn(
                  "border border-current px-3 py-1.5 font-mono text-xs uppercase tracking-widest",
                  kind === k
                    ? "bg-[#241c10] text-[#f3ead8] dark:bg-[#f0e6d2] dark:text-[#1d1810]"
                    : "bg-transparent hover:bg-black/5 dark:hover:bg-white/10",
                )}
              >
                {KIND_LABELS[k]}
              </button>
            ))}
          </div>
        )}

        <div aria-live="polite">
          <p className="mt-8 font-mono text-xs uppercase tracking-[0.25em] opacity-70">
            {active.shelfMark}
          </p>
          <h2 className="mt-2 font-serif text-4xl leading-tight sm:text-5xl">
            {active.heading}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed opacity-90">
            {active.reason}
          </p>
        </div>

        {/* The shelf: ghost spines, labeled as a sample, on a board */}
        <div className="mt-10" aria-hidden="true">
          <div className="flex items-end gap-2 px-2">
            {preview.map((label, i) => (
              <div
                key={label}
                className={cn(
                  "flex w-14 shrink-0 items-start justify-center border-2 border-dashed border-[#241c10]/50 dark:border-[#f0e6d2]/50 px-1 pt-3 sm:w-16",
                  i % 3 === 0 ? "h-44" : i % 3 === 1 ? "h-36" : "h-40",
                )}
              >
                <span className="font-mono text-[10px] uppercase tracking-widest opacity-60 [writing-mode:vertical-rl]">
                  {label}
                </span>
              </div>
            ))}
            <div className="mb-1 hidden font-mono text-[10px] uppercase tracking-widest opacity-60 sm:block">
              ← sample,
              <br />
              not your data
            </div>
          </div>
          <div className="h-3 bg-[#8a6b42] dark:bg-[#6d5433]" />
          <div className="flex justify-between px-6">
            <span className="h-5 w-3 bg-[#8a6b42] dark:bg-[#6d5433]" />
            <span className="h-5 w-3 bg-[#8a6b42] dark:bg-[#6d5433]" />
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-baseline gap-x-5 gap-y-3">
          <button
            type="button"
            onClick={() => onAction?.(kind)}
            className="bg-[#a63a2a] px-5 py-3 font-mono text-sm font-bold uppercase tracking-widest text-[#fdf6e9] shadow-[4px_4px_0_0_#241c10] transition-transform hover:-translate-y-0.5 dark:shadow-[4px_4px_0_0_#f0e6d2]"
          >
            {active.actionLabel}
          </button>
          {active.secondaryLabel && (
            <a
              href={active.secondaryHref ?? "#"}
              className="text-sm underline decoration-dotted underline-offset-4 hover:decoration-solid"
            >
              {active.secondaryLabel}
            </a>
          )}
        </div>

        <p className="mt-10 border-t border-[#241c10]/30 dark:border-[#f0e6d2]/30 pt-4 text-sm italic opacity-80">
          {footnote}
        </p>
      </div>
    </section>
  );
}

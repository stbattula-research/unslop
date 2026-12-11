import * as React from "react";
import { cn } from "../lib/utils";

/**
 * The Fuse Box — a settings page staged as a labelled fuse panel.
 * Every switch is a circuit: numbered, named for the thing it
 * controls, and labelled with its consequence in plain words —
 * never a bare toggle the reader has to guess at. Circuits are
 * grouped by who they affect (only you / everyone), because that
 * is the question a person actually brings to settings. A switch
 * locked by policy says so instead of pretending to work. The
 * main breaker — the destructive action — sits apart at the
 * bottom, names exactly what it cuts, and asks for the workspace
 * name typed back before it will move. Flat panel grey, ink, and
 * safety orange. Static, except the switches themselves.
 */

export interface Circuit {
  id: string;
  /** e.g. "Email notifications" — name the thing, not the state */
  label: string;
  /** e.g. "One email when someone replies to you. Nothing else." */
  consequence: string;
  defaultOn: boolean;
  /** e.g. "Locked by your workspace admin" — shown, switch disabled */
  lockedReason?: string;
}

export interface CircuitGroup {
  title: string;
  /** e.g. "Affects only you" / "Affects everyone — 12 people" */
  scope: string;
  circuits: Circuit[];
}

export interface FuseBoxProps {
  kicker?: string;
  heading?: string;
  standfirst?: string;
  groups?: CircuitGroup[];
  /** e.g. "Harbor & Finch" — typed back to arm the main breaker */
  workspaceName?: string;
  dangerTitle?: string;
  dangerConsequence?: string;
  dangerLabel?: string;
  /** called when a switch moves; the demo flips it in place */
  onToggle?: (id: string, on: boolean) => void;
  /** called when the main breaker is thrown; the demo schedules it */
  onDanger?: () => void;
  footnote?: string;
  className?: string;
}

const DEFAULT_GROUPS: CircuitGroup[] = [
  {
    title: "Your circuits",
    scope: "Affects only you",
    circuits: [
      {
        id: "email-notifications",
        label: "Email notifications",
        consequence: "One email when someone replies to you. No digest, no marketing.",
        defaultOn: true,
      },
      {
        id: "weekly-summary",
        label: "Weekly summary",
        consequence: "A Monday-morning summary of your week. Off means silence.",
        defaultOn: false,
      },
      {
        id: "public-profile",
        label: "Public profile",
        consequence: "Anyone with the link can see your name and photo. Your work stays private.",
        defaultOn: false,
      },
    ],
  },
  {
    title: "Workspace circuits",
    scope: "Affects everyone — 12 people",
    circuits: [
      {
        id: "guest-invites",
        label: "Guest invites",
        consequence: "Any member can invite guests. Guests see only what they are invited to.",
        defaultOn: true,
      },
      {
        id: "search-indexing",
        label: "Search-engine indexing",
        consequence: "Published pages can appear in search results. Turning this off hides new pages; old listings fade on their own schedule.",
        defaultOn: false,
      },
      {
        id: "two-factor",
        label: "Two-factor sign-in",
        consequence: "Every member needs a second code to sign in.",
        defaultOn: true,
        lockedReason: "Locked by your workspace admin — ask them to change it.",
      },
    ],
  },
];

export function FuseBox({
  kicker = "Settings · the fuse box",
  heading = "Every switch, labelled.",
  standfirst = "A fuse box works because someone wrote, in pencil, what each switch cuts. Settings deserve the same courtesy: every switch below says what it does, who it affects, and what happens when you flip it — before you flip it.",
  groups = DEFAULT_GROUPS,
  workspaceName = "Harbor & Finch",
  dangerTitle = "The main breaker",
  dangerConsequence = "Deleting this workspace cuts power to everything: 12 members lose access, published pages come down, and billing stops at the end of the current period. You have 14 days to restore it; after that, the data is gone for good.",
  dangerLabel = "Delete this workspace",
  onToggle,
  onDanger,
  footnote = "Sample panel — the workspace, the circuits, and the counts are placeholders. Wire in real settings: label every switch with its consequence, group by who is affected, and never show a switch that silently does nothing.",
  className,
}: FuseBoxProps) {
  const [state, setState] = React.useState<Record<string, boolean>>(() =>
    Object.fromEntries(
      groups.flatMap((g) => g.circuits.map((c) => [c.id, c.defaultOn])),
    ),
  );
  const [lastSaved, setLastSaved] = React.useState<string | null>(null);
  const [confirmText, setConfirmText] = React.useState("");
  const [breakerThrown, setBreakerThrown] = React.useState(false);
  let circuitNumber = 0;

  function flip(circuit: Circuit) {
    if (circuit.lockedReason) return;
    const next = !state[circuit.id];
    setState((s) => ({ ...s, [circuit.id]: next }));
    setLastSaved(`${circuit.label} is now ${next ? "on" : "off"} — saved.`);
    onToggle?.(circuit.id, next);
  }

  return (
    <section
      aria-label="Settings"
      className={cn(
        "bg-[#e9e6da] font-serif text-[#20241f] antialiased dark:bg-[#171a17] dark:text-[#e9e6da]",
        className,
      )}
    >
      <div className="mx-auto max-w-3xl px-5 py-8">
        <p className="m-0 flex flex-wrap items-baseline justify-between gap-x-4 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.25em] text-[#b3401e] dark:text-[#e07a4f]">
          <span>{kicker}</span>
          <span>{workspaceName}</span>
        </p>
        <h2 className="mt-3 text-5xl leading-tight font-black break-words">
          {heading}
        </h2>
        <p className="mt-3 max-w-[36rem] text-base leading-relaxed text-[#20241f]/80 dark:text-[#e9e6da]/80">
          {standfirst}
        </p>
        <p
          aria-live="polite"
          className="mt-4 font-mono text-xs tracking-wide text-[#20241f]/60 dark:text-[#e9e6da]/60"
        >
          {lastSaved ?? "Switches save the moment you flip them. Nothing here waits for a Save button."}
        </p>

        {groups.map((group) => (
          <div key={group.title} className="mt-8">
            <p className="m-0 flex flex-wrap items-baseline justify-between gap-x-4 border-b-2 border-[#20241f] pb-2 dark:border-[#e9e6da]">
              <span className="text-xl font-black">{group.title}</span>
              <span className="font-mono text-[0.6875rem] font-bold uppercase tracking-[0.2em] text-[#b3401e] dark:text-[#e07a4f]">
                {group.scope}
              </span>
            </p>
            <ul className="m-0 list-none p-0">
              {group.circuits.map((circuit) => {
                circuitNumber += 1;
                const on = state[circuit.id];
                const locked = Boolean(circuit.lockedReason);
                return (
                  <li
                    key={circuit.id}
                    className="flex flex-wrap items-start gap-x-4 gap-y-2 border-b border-dashed border-[#20241f]/25 py-4 dark:border-[#e9e6da]/25"
                  >
                    <span className="w-12 shrink-0 pt-1 font-mono text-sm font-bold whitespace-nowrap text-[#b3401e] dark:text-[#e07a4f]">
                      F-{String(circuitNumber).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-base leading-snug font-bold break-words">
                        {circuit.label}
                      </span>
                      <span className="mt-0.5 block text-sm leading-relaxed break-words text-[#20241f]/70 dark:text-[#e9e6da]/70">
                        {circuit.consequence}
                      </span>
                      {locked ? (
                        <span className="mt-0.5 block font-mono text-xs leading-relaxed break-words text-[#b3401e] dark:text-[#e07a4f]">
                          {circuit.lockedReason}
                        </span>
                      ) : null}
                    </span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={on}
                      aria-label={circuit.label}
                      disabled={locked}
                      onClick={() => flip(circuit)}
                      className={cn(
                        "flex shrink-0 items-center gap-2 border-2 px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-[0.15em]",
                        on
                          ? "border-[#20241f] bg-[#20241f] text-[#e9e6da] dark:border-[#e9e6da] dark:bg-[#e9e6da] dark:text-[#171a17]"
                          : "border-[#20241f]/40 bg-transparent text-[#20241f]/60 dark:border-[#e9e6da]/40 dark:text-[#e9e6da]/60",
                        locked && "cursor-not-allowed opacity-50",
                      )}
                    >
                      <span aria-hidden="true">{on ? "●" : "○"}</span>
                      {on ? "On" : "Off"}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}

        <div className="mt-10 border-2 border-[#b3401e] p-5">
          <p className="m-0 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.25em] text-[#b3401e] dark:text-[#e07a4f]">
            {dangerTitle}
          </p>
          {breakerThrown ? (
            <p className="mt-3 text-base leading-relaxed">
              Deletion scheduled. {workspaceName} will be deleted in 14 days —
              restore it any time before then from the email we just sent the
              workspace owner. (Demo: nothing was actually deleted.)
            </p>
          ) : (
            <>
              <p className="mt-3 text-base leading-relaxed break-words">
                {dangerConsequence}
              </p>
              <label className="mt-4 block">
                <span className="font-mono text-xs font-bold uppercase tracking-[0.15em]">
                  Type {workspaceName} to arm the breaker
                </span>
                <input
                  type="text"
                  value={confirmText}
                  onChange={(e) => setConfirmText(e.target.value)}
                  placeholder={workspaceName}
                  className="mt-2 box-border w-full min-w-0 border-2 border-[#20241f]/40 bg-transparent px-3 py-2 font-mono text-sm dark:border-[#e9e6da]/40"
                />
              </label>
              <button
                type="button"
                disabled={confirmText !== workspaceName}
                onClick={() => {
                  onDanger?.();
                  setBreakerThrown(true);
                }}
                className="mt-4 border-2 border-[#b3401e] bg-[#b3401e] px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.15em] text-[#f6f1e3] disabled:cursor-not-allowed disabled:bg-transparent disabled:text-[#b3401e]/50 dark:disabled:text-[#e07a4f]/50"
              >
                {dangerLabel}
              </button>
            </>
          )}
        </div>

        <p className="mt-6 font-mono text-xs leading-relaxed text-[#20241f]/60 dark:text-[#e9e6da]/60">
          {footnote}
        </p>
      </div>
    </section>
  );
}

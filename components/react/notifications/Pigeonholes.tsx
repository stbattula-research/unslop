import * as React from "react";
import { cn } from "../lib/utils";

/**
 * The Pigeonholes — a notifications inbox staged as a mailroom
 * wall of labelled slots. Every notification is a letter in a
 * numbered hole: it names what happened and the thing it happened
 * to ("Maya commented on Billing Q3", never "New activity"), it
 * carries a real time, and unread is a NEW stamp plus a heavier
 * title — never colour alone. Opening the wall marks nothing
 * read; a letter is read when you say so, one at a time or all
 * at once with the explicit button. "All caught up" and "nothing
 * here yet" are different states and say different things. Flat
 * mailroom cream, ink, and postmark red. Static, except the
 * sorting itself.
 */

export interface Letter {
  id: string;
  /** e.g. "Mention", "Review", "System" — what sort of letter */
  kind: string;
  /** e.g. "Maya commented on Billing Q3" — name the object */
  title: string;
  detail: string;
  /** e.g. "9:41 AM" — a real time, printed on the letter */
  time: string;
  unread?: boolean;
  /** e.g. "Open the thread" — only for a real next step */
  actionLabel?: string;
}

export interface LetterGroup {
  /** e.g. "Today", "Yesterday", "Earlier" */
  title: string;
  letters: Letter[];
}

export interface PigeonholesProps {
  kicker?: string;
  heading?: string;
  standfirst?: string;
  groups?: LetterGroup[];
  /** called when a letter is marked read or unread */
  onMark?: (id: string, read: boolean) => void;
  /** called when "Mark all read" is pressed */
  onMarkAllRead?: () => void;
  /** called when a letter's action is pressed */
  onAction?: (id: string) => void;
  footnote?: string;
  className?: string;
}

const DEFAULT_GROUPS: LetterGroup[] = [
  {
    title: "Today",
    letters: [
      {
        id: "maya-billing",
        kind: "Mention",
        title: "Maya commented on Billing Q3",
        detail: "“The refund line needs a second pair of eyes before Friday.”",
        time: "9:41 AM",
        unread: true,
        actionLabel: "Open the thread",
      },
      {
        id: "deploy-failed",
        kind: "System",
        title: "The Tuesday deploy failed its checks",
        detail: "Two checks failed; nothing reached production. The log names both.",
        time: "8:07 AM",
        unread: true,
        actionLabel: "Read the log",
      },
      {
        id: "invoice-paid",
        kind: "Billing",
        title: "Invoice 1042 was paid",
        detail: "Harbor & Finch paid in full. The receipt is filed with the invoice.",
        time: "7:15 AM",
      },
    ],
  },
  {
    title: "Yesterday",
    letters: [
      {
        id: "review-requested",
        kind: "Review",
        title: "Jonas asked you to review the onboarding draft",
        detail: "Four pages, comments open. He asked for the first two by Thursday.",
        time: "4:52 PM",
        unread: true,
        actionLabel: "Open the draft",
      },
      {
        id: "export-ready",
        kind: "System",
        title: "Your March export is ready",
        detail: "The file is kept for 30 days, then deleted whether you fetched it or not.",
        time: "11:03 AM",
      },
    ],
  },
  {
    title: "Earlier",
    letters: [
      {
        id: "seat-added",
        kind: "Workspace",
        title: "Priya joined Harbor & Finch",
        detail: "She was added by Maya and can see the projects she was invited to.",
        time: "Mon 2:20 PM",
      },
    ],
  },
];

export function Pigeonholes({
  kicker = "Notifications · the pigeonholes",
  heading = "Your mail, sorted.",
  standfirst = "A mailroom wall works because every slot is labelled and nothing is hidden to make the count look smaller. Each letter below says what happened, to what, and when — and it stays unread until you say otherwise.",
  groups = DEFAULT_GROUPS,
  onMark,
  onMarkAllRead,
  onAction,
  footnote = "Sample wall — the letters, times, and counts are placeholders. Wire in real notifications: name the object in every title, print a real time, and never mark a letter read just because the panel opened.",
  className,
}: PigeonholesProps) {
  const all = groups.flatMap((g) => g.letters);
  const [read, setRead] = React.useState<Record<string, boolean>>(() =>
    Object.fromEntries(all.map((l) => [l.id, !l.unread])),
  );
  const [filter, setFilter] = React.useState<"all" | "unread">("all");
  const [lastSorted, setLastSorted] = React.useState<string | null>(null);
  const unreadCount = all.filter((l) => !read[l.id]).length;
  let slotNumber = 0;

  function mark(letter: Letter) {
    const next = !read[letter.id];
    setRead((s) => ({ ...s, [letter.id]: next }));
    setLastSorted(
      next
        ? `Filed as read: ${letter.title}.`
        : `Back in the unread pile: ${letter.title}.`,
    );
    onMark?.(letter.id, next);
  }

  function markAllRead() {
    setRead(Object.fromEntries(all.map((l) => [l.id, true])));
    setLastSorted("Every letter filed as read. The wall is clear.");
    onMarkAllRead?.();
  }

  return (
    <section
      aria-label="Notifications"
      className={cn(
        "bg-[#f3ecdc] font-serif text-[#2b2118] antialiased dark:bg-[#1d1712] dark:text-[#f3ecdc]",
        className,
      )}
    >
      <div className="mx-auto max-w-3xl px-5 py-8">
        <p className="m-0 flex flex-wrap items-baseline justify-between gap-x-4 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.25em] text-[#a63d22] dark:text-[#e08a6d]">
          <span>{kicker}</span>
          <span>
            {all.length === 0
              ? "No letters"
              : unreadCount === 0
                ? "All caught up"
                : `${unreadCount} unread of ${all.length}`}
          </span>
        </p>
        <h2 className="mt-3 text-5xl leading-tight font-black break-words">
          {heading}
        </h2>
        <p className="mt-3 max-w-[36rem] text-base leading-relaxed text-[#2b2118]/80 dark:text-[#f3ecdc]/80">
          {standfirst}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          {(["all", "unread"] as const).map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={cn(
                "border-2 px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-[0.15em]",
                filter === f
                  ? "border-[#2b2118] bg-[#2b2118] text-[#f3ecdc] dark:border-[#f3ecdc] dark:bg-[#f3ecdc] dark:text-[#1d1712]"
                  : "border-[#2b2118]/40 bg-transparent text-[#2b2118]/60 dark:border-[#f3ecdc]/40 dark:text-[#f3ecdc]/60",
              )}
            >
              {f === "all" ? `All letters (${all.length})` : `Unread (${unreadCount})`}
            </button>
          ))}
          <button
            type="button"
            disabled={unreadCount === 0}
            onClick={markAllRead}
            className="border-2 border-[#a63d22] px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-[0.15em] text-[#a63d22] disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#e08a6d] dark:text-[#e08a6d]"
          >
            Mark all read
          </button>
        </div>
        <p
          aria-live="polite"
          className="mt-3 font-mono text-xs tracking-wide text-[#2b2118]/60 dark:text-[#f3ecdc]/60"
        >
          {lastSorted ??
            "Opening this wall marked nothing read. A letter is read when you file it."}
        </p>

        {all.length === 0 ? (
          <p className="mt-8 border-2 border-dashed border-[#2b2118]/30 p-5 text-base leading-relaxed dark:border-[#f3ecdc]/30">
            Nothing here yet. When someone mentions you, asks for a review, or
            a system job needs you, the letter lands in a slot on this wall.
          </p>
        ) : filter === "unread" && unreadCount === 0 ? (
          <p className="mt-8 border-2 border-dashed border-[#2b2118]/30 p-5 text-base leading-relaxed dark:border-[#f3ecdc]/30">
            All caught up — every letter on the wall has been read. Switch to
            All letters to see them again; reading never deletes.
          </p>
        ) : (
          groups.map((group) => {
            const visible = group.letters.filter(
              (l) => filter === "all" || !read[l.id],
            );
            if (visible.length === 0) return null;
            return (
              <div key={group.title} className="mt-8">
                <p className="m-0 flex flex-wrap items-baseline justify-between gap-x-4 border-b-2 border-[#2b2118] pb-2 dark:border-[#f3ecdc]">
                  <span className="text-xl font-black">{group.title}</span>
                  <span className="font-mono text-[0.6875rem] font-bold uppercase tracking-[0.2em] text-[#a63d22] dark:text-[#e08a6d]">
                    {visible.length} {visible.length === 1 ? "letter" : "letters"}
                  </span>
                </p>
                <ul className="m-0 list-none p-0">
                  {visible.map((letter) => {
                    slotNumber += 1;
                    const isRead = read[letter.id];
                    return (
                      <li
                        key={letter.id}
                        className="flex flex-wrap items-start gap-x-4 gap-y-2 border-b border-dashed border-[#2b2118]/25 py-4 dark:border-[#f3ecdc]/25"
                      >
                        <span className="w-12 shrink-0 pt-1 font-mono text-sm font-bold whitespace-nowrap text-[#a63d22] dark:text-[#e08a6d]">
                          P-{String(slotNumber).padStart(2, "0")}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex flex-wrap items-baseline gap-x-2">
                            <span
                              className={cn(
                                "text-base leading-snug break-words",
                                isRead ? "font-normal" : "font-black",
                              )}
                            >
                              {letter.title}
                            </span>
                            {!isRead ? (
                              <span className="rotate-[-3deg] border border-[#a63d22] px-1 font-mono text-[0.625rem] font-bold uppercase tracking-[0.15em] text-[#a63d22] dark:border-[#e08a6d] dark:text-[#e08a6d]">
                                New
                              </span>
                            ) : null}
                          </span>
                          <span className="mt-0.5 block text-sm leading-relaxed break-words text-[#2b2118]/70 dark:text-[#f3ecdc]/70">
                            {letter.detail}
                          </span>
                          <span className="mt-1 block font-mono text-xs tracking-wide text-[#2b2118]/55 dark:text-[#f3ecdc]/55">
                            {letter.kind} · {letter.time} ·{" "}
                            {isRead ? "read" : "unread"}
                          </span>
                        </span>
                        <span className="flex shrink-0 flex-col items-stretch gap-1.5">
                          {letter.actionLabel ? (
                            <button
                              type="button"
                              onClick={() => onAction?.(letter.id)}
                              className="border-2 border-[#2b2118] bg-[#2b2118] px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#f3ecdc] dark:border-[#f3ecdc] dark:bg-[#f3ecdc] dark:text-[#1d1712]"
                            >
                              {letter.actionLabel}
                            </button>
                          ) : null}
                          <button
                            type="button"
                            onClick={() => mark(letter)}
                            aria-label={`${isRead ? "Mark unread" : "Mark read"}: ${letter.title}`}
                            className="border-2 border-[#2b2118]/40 px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#2b2118]/70 dark:border-[#f3ecdc]/40 dark:text-[#f3ecdc]/70"
                          >
                            {isRead ? "Mark unread" : "Mark read"}
                          </button>
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })
        )}

        <p className="mt-6 font-mono text-xs leading-relaxed text-[#2b2118]/60 dark:text-[#f3ecdc]/60">
          {footnote}
        </p>
      </div>
    </section>
  );
}

import * as React from "react";
import { cn } from "../lib/utils";

/**
 * Letters to the Editor — a comment section staged as a newspaper
 * letters page. Most comment widgets hide their workings: counts
 * nobody can check, held comments that vanish, removed comments
 * that leave replies talking to nobody. This one prints the
 * workings. The count at the top is computed from the letters
 * shown and names how many are held or removed. A removed letter
 * stays as a placeholder with its reason, so the thread under it
 * still reads. A new letter is stamped HELD FOR REVIEW when
 * moderation is on — it is never silently swallowed, and never
 * pretends to be public before an editor has seen it. Flat
 * newsprint, ink, one editor's red. Static, except the writing.
 */

export type LetterStatus = "published" | "held" | "removed";

export interface Letter {
  id: string;
  author: string;
  /** printed after the name, e.g. "McKinney, TX" */
  place?: string;
  /** human date, printed as given, e.g. "30 Dec 2026" */
  date: string;
  body: string;
  status?: LetterStatus;
  /** why a letter was removed — printed in its place */
  removedReason?: string;
  /** e.g. "Edited 31 Dec, typo in the second line" */
  editedNote?: string;
  /** the article author's own letters are marked, not disguised */
  isAuthor?: boolean;
  helpful?: number;
  replies?: Letter[];
}

export interface LettersToEditorProps {
  kicker?: string;
  heading?: string;
  standfirst?: string;
  letters?: Letter[];
  /** when true, a submitted letter is held for review, not published */
  moderation?: boolean;
  guidelines?: string[];
  maxLength?: number;
  /** called with the new letter when the reader submits one */
  onSubmit?: (letter: Letter) => void;
  footnote?: string;
  className?: string;
}

const DEFAULT_LETTERS: Letter[] = [
  {
    id: "l1",
    author: "Priya Nair",
    place: "Austin, TX",
    date: "29 Dec 2026",
    body: "The point about naming the cause is the whole piece. Our dashboard said \"nothing here\" for three different problems and support got a ticket for each one. We split the states last week and the tickets stopped.",
    helpful: 14,
    replies: [
      {
        id: "l1-r1",
        author: "Sai Teja Battula",
        date: "29 Dec 2026",
        body: "That is exactly the failure this was built against. One vague line, three different fixes, and the reader pays for all of them.",
        isAuthor: true,
        helpful: 6,
      },
    ],
  },
  {
    id: "l2",
    author: "Marcus Webb",
    place: "Chicago, IL",
    date: "29 Dec 2026",
    body: "Disagree on one thing: a cleared inbox is not always a result. Sometimes it means the filters ate the mail. The copy should let you check, not just congratulate you.",
    editedNote: "Edited 29 Dec — softened the first line.",
    helpful: 9,
  },
  {
    id: "l3",
    author: "A reader",
    date: "30 Dec 2026",
    body: "",
    status: "removed",
    removedReason: "Removed by the editor: it named a private phone number. The replies below stay, because they answer the argument, not the number.",
    replies: [
      {
        id: "l3-r1",
        author: "Elena Ruiz",
        place: "Denver, CO",
        date: "30 Dec 2026",
        body: "For anyone arriving late: the claim was that empty states are decoration. They are not — they are where a product explains itself when it has nothing else to show.",
        helpful: 4,
      },
    ],
  },
];

const DEFAULT_GUIDELINES = [
  "Sign your name. Anonymous letters are held, not published.",
  "Argue with the piece, not with the other readers.",
  "No private phone numbers, addresses, or email addresses — yours or anyone else's.",
];

function countLetters(letters: Letter[]): Record<LetterStatus, number> {
  const counts: Record<LetterStatus, number> = { published: 0, held: 0, removed: 0 };
  const walk = (list: Letter[]) => {
    for (const letter of list) {
      counts[letter.status ?? "published"] += 1;
      if (letter.replies) walk(letter.replies);
    }
  };
  walk(letters);
  return counts;
}

function LetterBody({
  letter,
  number,
  depth,
  onHelpful,
  helpfulPressed,
  onReply,
  replyOpen,
}: {
  letter: Letter;
  number: string;
  depth: number;
  onHelpful: (id: string) => void;
  helpfulPressed: boolean;
  onReply: (id: string) => void;
  replyOpen: boolean;
}) {
  const [reported, setReported] = React.useState(false);
  const status = letter.status ?? "published";
  return (
    <article
      id={`letter-${letter.id}`}
      className={cn(depth > 0 && "ml-6 border-l-2 border-[#1c1a16]/25 pl-5 dark:border-[#f2ecdd]/25 sm:ml-10")}
    >
      <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.18em]">
        <span className="opacity-60">No. {number}</span>
        <span className="font-bold">{letter.author}</span>
        {letter.place && <span className="opacity-70">{letter.place}</span>}
        <span className="opacity-70">{letter.date}</span>
        {letter.isAuthor && (
          <span className="border border-[#9c2b1b] px-1.5 py-0.5 font-bold text-[#9c2b1b] dark:border-[#e07a63] dark:text-[#e07a63]">
            The author replies
          </span>
        )}
        {status === "held" && (
          <span className="-rotate-1 border-2 border-[#9c2b1b] px-1.5 py-0.5 font-bold text-[#9c2b1b] dark:border-[#e07a63] dark:text-[#e07a63]">
            Held for review
          </span>
        )}
      </p>

      {status === "removed" ? (
        <p className="mt-3 max-w-2xl border border-dashed border-[#1c1a16]/40 dark:border-[#f2ecdd]/40 p-4 text-sm italic leading-relaxed opacity-80">
          {letter.removedReason ?? "Removed by the editor. The replies below stay, so the thread still reads."}
        </p>
      ) : (
        <>
          <p className="mt-3 max-w-2xl leading-relaxed">{letter.body}</p>
          {letter.editedNote && (
            <p className="mt-2 text-sm italic opacity-70">{letter.editedNote}</p>
          )}
          {status === "held" && (
            <p className="mt-2 text-sm italic opacity-70">
              This letter is waiting for an editor. It is shown to you, not yet to
              other readers — held is a state, not a disappearance.
            </p>
          )}
          <p className="mt-3 flex flex-wrap items-baseline gap-x-5 gap-y-2 text-sm">
            <button
              type="button"
              aria-pressed={helpfulPressed}
              onClick={() => onHelpful(letter.id)}
              className="underline decoration-dotted underline-offset-4 hover:decoration-solid"
            >
              Helpful ({(letter.helpful ?? 0) + (helpfulPressed ? 1 : 0)})
            </button>
            {depth === 0 && (
              <button
                type="button"
                aria-expanded={replyOpen}
                onClick={() => onReply(letter.id)}
                className="underline decoration-dotted underline-offset-4 hover:decoration-solid"
              >
                Reply
              </button>
            )}
            <a
              href={`#letter-${letter.id}`}
              className="underline decoration-dotted underline-offset-4 hover:decoration-solid"
            >
              Permalink
            </a>
            <button
              type="button"
              disabled={reported}
              onClick={() => setReported(true)}
              className="opacity-70 underline decoration-dotted underline-offset-4 hover:decoration-solid disabled:no-underline"
            >
              {reported ? "Reported — an editor will look" : "Report"}
            </button>
          </p>
        </>
      )}
    </article>
  );
}

export function LettersToEditor({
  kicker = "Comments · letters to the editor",
  heading = "Letters to the Editor",
  standfirst = "Readers write in. The editor prints what passes the rules below, holds what needs a second look, and says so when a letter is removed — the thread is never quietly rewritten.",
  letters: initialLetters = DEFAULT_LETTERS,
  moderation = true,
  guidelines = DEFAULT_GUIDELINES,
  maxLength = 1000,
  onSubmit,
  footnote = "Counts on this page are computed from the letters shown, held and removed included. If a number here ever disagrees with the letters under it, the letters are right and the number is a bug.",
  className,
}: LettersToEditorProps) {
  const [letters, setLetters] = React.useState<Letter[]>(initialLetters);
  const [name, setName] = React.useState("");
  const [place, setPlace] = React.useState("");
  const [body, setBody] = React.useState("");
  const [replyTo, setReplyTo] = React.useState<string | null>(null);
  const [helpful, setHelpful] = React.useState<Record<string, boolean>>({});
  const [notice, setNotice] = React.useState("");

  const counts = countLetters(letters);
  const total = counts.published + counts.held + counts.removed;

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const trimmed = body.trim();
    if (!trimmed) {
      setNotice("The letter is empty. Write the argument first, then send it.");
      return;
    }
    const letter: Letter = {
      id: `letter-${letters.length + 1}-${trimmed.length}`,
      author: name.trim() || "Unsigned",
      place: place.trim() || undefined,
      date: "Today",
      body: trimmed,
      status: moderation || !name.trim() ? "held" : "published",
      helpful: 0,
    };
    if (replyTo) {
      setLetters((prev) =>
        prev.map((l) =>
          l.id === replyTo ? { ...l, replies: [...(l.replies ?? []), letter] } : l,
        ),
      );
    } else {
      setLetters((prev) => [...prev, letter]);
    }
    onSubmit?.(letter);
    setBody("");
    setReplyTo(null);
    setNotice(
      letter.status === "held"
        ? "Received and held for review. It appears above with a HELD stamp so you can see it arrived; other readers see it once an editor passes it."
        : "Published. Your letter is at the foot of the page, in the order it arrived.",
    );
  }

  const composer = (
    <form onSubmit={submit} className="border-2 border-current p-5">
      <p className="font-mono text-xs uppercase tracking-[0.2em]">
        {replyTo ? "Reply to that letter" : "Write to the editor"}
      </p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="font-mono text-xs uppercase tracking-widest">Your name</span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
            className="mt-1 w-full border border-current bg-transparent px-3 py-2 text-base"
            placeholder="Signed letters print first"
          />
        </label>
        <label className="block text-sm">
          <span className="font-mono text-xs uppercase tracking-widest">Town (optional)</span>
          <input
            value={place}
            onChange={(e) => setPlace(e.target.value)}
            className="mt-1 w-full border border-current bg-transparent px-3 py-2 text-base"
            placeholder="McKinney, TX"
          />
        </label>
      </div>
      <label className="mt-4 block text-sm">
        <span className="font-mono text-xs uppercase tracking-widest">Your letter</span>
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value.slice(0, maxLength))}
          rows={5}
          className="mt-1 w-full border border-current bg-transparent px-3 py-2 text-base leading-relaxed"
          placeholder="Sir — your piece claims…"
        />
      </label>
      <p className="mt-2 flex flex-wrap items-baseline justify-between gap-3 text-sm">
        <span className="opacity-70">
          {body.length} of {maxLength} characters
          {moderation ? " · an editor reads every letter before it prints" : ""}
        </span>
        <span className="flex gap-4">
          {replyTo && (
            <button
              type="button"
              onClick={() => setReplyTo(null)}
              className="underline decoration-dotted underline-offset-4"
            >
              Write a new letter instead
            </button>
          )}
          <button
            type="submit"
            className="bg-[#9c2b1b] px-5 py-2.5 font-mono text-sm font-bold uppercase tracking-widest text-[#fdf6e9] shadow-[4px_4px_0_0_#1c1a16] transition-transform hover:-translate-y-0.5 dark:shadow-[4px_4px_0_0_#f2ecdd]"
          >
            Send the letter
          </button>
        </span>
      </p>
      {notice && (
        <p aria-live="polite" className="mt-3 text-sm italic">
          {notice}
        </p>
      )}
    </form>
  );

  return (
    <section
      aria-label="Comments"
      className={cn(
        "bg-[#f7f1e1] px-6 py-14 text-[#1c1a16] dark:bg-[#171410] dark:text-[#f2ecdd]",
        className,
      )}
    >
      <div className="mx-auto max-w-3xl">
        <p className="flex flex-wrap items-baseline justify-between gap-3 border-b-2 border-current pb-3 font-mono text-xs uppercase tracking-[0.2em]">
          <span>{kicker}</span>
          <span className="-rotate-2 border-2 border-[#9c2b1b] px-2 py-0.5 font-bold text-[#9c2b1b] dark:border-[#e07a63] dark:text-[#e07a63]">
            Moderation printed
          </span>
        </p>

        <h2 className="mt-8 font-serif text-4xl leading-tight sm:text-5xl">{heading}</h2>
        <p className="mt-4 max-w-2xl leading-relaxed opacity-90">{standfirst}</p>
        <p className="mt-4 font-mono text-xs uppercase tracking-[0.18em] opacity-80">
          {total} {total === 1 ? "letter" : "letters"} on this page · {counts.published}{" "}
          published · {counts.held} held · {counts.removed} removed
        </p>

        <div className="mt-8 border-y border-[#1c1a16]/40 dark:border-[#f2ecdd]/40 py-4">
          <p className="font-mono text-xs uppercase tracking-[0.2em]">House rules</p>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm leading-relaxed">
            {guidelines.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ol>
        </div>

        <div className="mt-10 space-y-10">
          {letters.map((letter, i) => (
            <div key={letter.id}>
              <LetterBody
                letter={letter}
                number={String(i + 1)}
                depth={0}
                helpfulPressed={!!helpful[letter.id]}
                onHelpful={(id) => setHelpful((p) => ({ ...p, [id]: !p[id] }))}
                replyOpen={replyTo === letter.id}
                onReply={(id) => setReplyTo(replyTo === id ? null : id)}
              />
              {(letter.replies ?? []).map((reply, j) => (
                <div key={reply.id} className="mt-6">
                  <LetterBody
                    letter={reply}
                    number={`${i + 1}.${j + 1}`}
                    depth={1}
                    helpfulPressed={!!helpful[reply.id]}
                    onHelpful={(id) => setHelpful((p) => ({ ...p, [id]: !p[id] }))}
                    replyOpen={false}
                    onReply={() => undefined}
                  />
                </div>
              ))}
              {replyTo === letter.id && <div className="mt-6">{composer}</div>}
            </div>
          ))}
        </div>

        {!replyTo && <div className="mt-12">{composer}</div>}

        <p className="mt-10 border-t border-[#1c1a16]/30 dark:border-[#f2ecdd]/30 pt-4 text-sm italic opacity-80">
          {footnote}
        </p>
      </div>
    </section>
  );
}

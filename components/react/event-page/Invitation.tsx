import * as React from "react";
import { cn } from "../lib/utils";

/**
 * The Invitation — an event page staged as a printed invitation.
 * The what, when, where, and price are engraved up top, in text —
 * never buried in a hero image or behind the register button. The
 * program is the order of service, with real times. The RSVP is a
 * reply card: three fields, a reply-by date that is real, and a
 * confirmation written in place with a number. No countdown timer,
 * no "only N seats left" — an invitation states the facts and lets
 * the guest decide. Flat invitation paper/ink/press-red, static.
 * An invitation is printed, so it stays on paper in both modes,
 * by genre.
 */

export interface ProgramItem {
  /** e.g. "6:00 PM" */
  time: string;
  /** e.g. "Doors — ink mixing at the long table" */
  title: string;
  /** e.g. "Coffee, and the smell of fresh ink." */
  detail?: string;
}

export interface InvitationProps {
  kicker?: string;
  /** e.g. "Letterpress, Live" — the event name, in oversized serif */
  heading?: string;
  standfirst?: string;
  /** e.g. "Harbor & Finch Press" */
  host?: string;
  /** e.g. "An evening at the print shop" */
  occasion?: string;
  /** e.g. "Saturday, December 12, 2026" */
  date?: string;
  /** e.g. "6:00–9:00 PM" */
  time?: string;
  /** e.g. "Central Time" — printed, never assumed */
  timezone?: string;
  /** e.g. "The Print Shop" */
  venue?: string;
  /** e.g. "214 Alder Street, Portland, OR 97204" */
  address?: string;
  /** e.g. "Free" or "$25" — printed before the RSVP form, never after it */
  admission?: string;
  /** e.g. ["Materials included", "One print to take home", "Coffee and ink"] */
  admissionIncludes?: string[];
  /** the order of service, with real times */
  program?: ProgramItem[];
  /** e.g. "Thursday, December 10, 2026" — a real date, not a timer */
  replyBy?: string;
  /** e.g. "Reply" — the submit label on the reply card */
  rsvpLabel?: string;
  /** called with the reply when the card is sent; the demo writes the reply in place */
  onReply?: (reply: { name: string; email: string; guests: number }) => void;
  footnote?: string;
  className?: string;
}

const DEFAULT_PROGRAM: ProgramItem[] = [
  {
    time: "6:00 PM",
    title: "Doors — ink mixing at the long table",
    detail: "Coffee, and the smell of fresh ink.",
  },
  {
    time: "6:30 PM",
    title: "The press, running",
    detail: "One plate, one color, forty impressions — and what can go wrong.",
  },
  {
    time: "7:15 PM",
    title: "Print your own",
    detail: "Set your name in type. Pull the lever. Keep the print.",
  },
  {
    time: "8:30 PM",
    title: "Show and tell",
    detail: "Every print on the wall, in the order it came off the press.",
  },
];

export function Invitation({
  kicker = "Event · the invitation",
  heading = "Letterpress, Live",
  standfirst = "An evening at the print shop: one press, one color, forty impressions, and your name set in type. Come and watch the machine work, then work it yourself. This page is the whole invitation — the date, the place, the price, and the program are all above the reply card, because a guest should never have to register to find out what they are registering for.",
  host = "Harbor & Finch Press",
  occasion = "An evening at the print shop",
  date = "Saturday, December 12, 2026",
  time = "6:00–9:00 PM",
  timezone = "Central Time",
  venue = "The Print Shop",
  address = "214 Alder Street, Portland, OR 97204",
  admission = "$25",
  admissionIncludes = [
    "Materials included",
    "One print to take home",
    "Coffee, and the smell of fresh ink",
  ],
  program = DEFAULT_PROGRAM,
  replyBy = "Thursday, December 10, 2026",
  rsvpLabel = "Send the reply",
  onReply,
  footnote = "Sample invitation — the event, the date, the venue, and the price are placeholders. Wire in a real event: print the date, the time zone, the place, and the price before the reply card, and keep the reply-by date real.",
  className,
}: InvitationProps) {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [guests, setGuests] = React.useState("1");
  const [replied, setReplied] = React.useState(false);
  // A demo starting point, not a live queue count — the integrator's
  // onReply wires the real reply book.
  const replyNumber = "Nº 047";

  function handleReply(event: React.FormEvent) {
    event.preventDefault();
    onReply?.({ name, email, guests: Number(guests) });
    setReplied(true);
  }

  return (
    <section
      aria-label="Event invitation"
      className={cn(
        "bg-[#f6f1e3] font-serif text-[#221c14] antialiased",
        className,
      )}
    >
      <div className="mx-auto max-w-3xl px-5 py-8">
        <div className="border-2 border-[#221c14] bg-[#fbf7ec] p-5 sm:p-8">
          <p className="m-0 flex flex-wrap items-baseline justify-between gap-x-4 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.25em] text-[#8f2d20]">
            <span>{kicker}</span>
            <span>{host}</span>
          </p>
          <p className="mt-4 text-center font-mono text-xs font-bold uppercase tracking-[0.3em] text-[#8f2d20]">
            You are cordially invited
          </p>
          <h2 className="mt-2 text-center text-5xl leading-tight font-black break-words">
            {heading}
          </h2>
          <p className="mt-2 text-center text-lg leading-snug font-bold italic">
            {occasion}
          </p>
          <p className="mt-3 max-w-[36rem] text-center text-base leading-relaxed text-[#221c14]/80 sm:mx-auto">
            {standfirst}
          </p>

          <div className="mt-6 grid gap-4 border-t-2 border-[#221c14] pt-5 text-center sm:grid-cols-3">
            <div className="min-w-0">
              <p className="m-0 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.25em] text-[#8f2d20]">
                When
              </p>
              <p className="mt-1 text-base leading-snug font-bold break-words">
                {date}
              </p>
              <p className="mt-0.5 font-mono text-sm leading-relaxed break-words text-[#221c14]/70">
                {time} · {timezone}
              </p>
            </div>
            <div className="min-w-0">
              <p className="m-0 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.25em] text-[#8f2d20]">
                Where
              </p>
              <p className="mt-1 text-base leading-snug font-bold break-words">
                {venue}
              </p>
              <p className="mt-0.5 font-mono text-sm leading-relaxed break-words text-[#221c14]/70">
                {address}
              </p>
            </div>
            <div className="min-w-0">
              <p className="m-0 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.25em] text-[#8f2d20]">
                Admission
              </p>
              <p className="mt-1 text-base leading-snug font-bold break-words">
                {admission}
              </p>
              <p className="mt-0.5 font-mono text-sm leading-relaxed break-words text-[#221c14]/70">
                {admissionIncludes.join(" · ")}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <p className="m-0 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.25em] text-[#8f2d20]">
            The order of service
          </p>
          <ul className="mt-4 list-none">
            {program.map((item) => (
              <li
                key={item.time}
                className="flex flex-wrap gap-x-4 gap-y-1 border-t border-dashed border-[#221c14]/25 py-3 first:border-t-0 first:pt-0"
              >
                <span className="w-20 shrink-0 font-mono text-sm font-bold whitespace-nowrap text-[#8f2d20]">
                  {item.time}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-base leading-snug font-bold break-words">
                    {item.title}
                  </span>
                  {item.detail && (
                    <span className="mt-0.5 block font-mono text-xs leading-relaxed break-words text-[#221c14]/60">
                      {item.detail}
                    </span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 border-2 border-[#221c14] bg-[#fbf7ec] p-5 sm:p-6">
          {replied ? (
            <div>
              <p className="m-0 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.25em] text-[#8f2d20]">
                Reply received
              </p>
              <p className="mt-3 text-2xl leading-snug font-black break-words">
                You are on the list{name ? `, ${name}` : ""}.
              </p>
              <p className="mt-2 font-mono text-sm leading-relaxed break-words text-[#221c14]/70">
                Reply {replyNumber} · {guests}{" "}
                {Number(guests) === 1 ? "guest" : "guests"} · {date},{" "}
                {time} · {venue}
              </p>
              <p className="mt-2 text-base leading-relaxed text-[#221c14]/80">
                The details will come by email. If you cannot make it, write
                and say so — the seat goes to the next name on the list.
              </p>
            </div>
          ) : (
            <form onSubmit={handleReply}>
              <p className="m-0 flex flex-wrap items-baseline justify-between gap-x-4 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.25em] text-[#8f2d20]">
                <span>The reply card</span>
                <span>Reply by {replyBy}</span>
              </p>
              <div className="mt-4 grid gap-4 sm:grid-cols-[1fr_1fr_5rem]">
                <label className="block min-w-0">
                  <span className="block font-mono text-xs font-bold uppercase tracking-[0.15em]">
                    Name
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Your name"
                    className="mt-1 w-full min-w-0 border-2 border-[#221c14] bg-[#f6f1e3] px-3 py-2 font-serif text-base text-[#221c14] outline-none placeholder:text-[#221c14]/40 focus:border-[#8f2d20]"
                  />
                </label>
                <label className="block min-w-0">
                  <span className="block font-mono text-xs font-bold uppercase tracking-[0.15em]">
                    Email
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                    className="mt-1 w-full min-w-0 border-2 border-[#221c14] bg-[#f6f1e3] px-3 py-2 font-serif text-base text-[#221c14] outline-none placeholder:text-[#221c14]/40 focus:border-[#8f2d20]"
                  />
                </label>
                <label className="block min-w-0">
                  <span className="block font-mono text-xs font-bold uppercase tracking-[0.15em]">
                    Guests
                  </span>
                  <select
                    value={guests}
                    onChange={(event) => setGuests(event.target.value)}
                    className="mt-1 w-full min-w-0 border-2 border-[#221c14] bg-[#f6f1e3] px-3 py-2 font-serif text-base text-[#221c14] outline-none focus:border-[#8f2d20]"
                  >
                    {["1", "2", "3", "4"].map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <p className="mt-4">
                <button
                  type="submit"
                  className="inline-block border-2 border-[#221c14] bg-[#221c14] px-5 py-3 font-mono text-sm font-bold tracking-wide text-[#fbf7ec] uppercase"
                >
                  {rsvpLabel} →
                </button>
              </p>
              <p className="mt-2 font-mono text-xs leading-relaxed text-[#221c14]/60">
                Three fields, that is all. No countdown, no seats-left
                counter — the reply-by date is the only deadline, and it is
                printed above.
              </p>
            </form>
          )}
        </div>

        <p className="mt-4 text-center font-mono text-xs leading-relaxed text-[#221c14]/50">
          {footnote}
        </p>
      </div>
    </section>
  );
}

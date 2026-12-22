import * as React from "react";
import { cn } from "../lib/utils";

/**
 * The Letter of Introduction — a referral program page staged
 * as a formal letter of introduction. A referral is one person
 * vouching for something to another person, so the page reads
 * like the letter that does the vouching: who is introducing
 * whom, what each side actually gets, and what has to happen
 * first. Both rewards print side by side at the same weight,
 * the qualifying step is named in plain words, and the limits
 * — cap, expiry, self-referrals excluded — are set in the same
 * size type as the promise, not buried under it. The note a
 * friend receives is editable and written in the sender's
 * voice, not marketing's. No contact import, no countdown,
 * no leaderboard. Flat letter paper, brown ink, sealing-wax
 * red. Static, except the sending.
 */

export interface IntroductionInvitation {
  id: string;
  /** who was invited — initials or a first name, never a full address book */
  name: string;
  date: string;
  status: "sent" | "joined" | "reward-earned" | "expired";
  /** e.g. "$10 credit earned 4 Dec" — printed only when present */
  note?: string;
}

export interface LetterOfIntroductionProps {
  kicker?: string;
  heading?: string;
  standfirst?: string;
  /** the person doing the vouching, e.g. "Maya" */
  senderName?: string;
  productName?: string;
  /** what the friend gets, in real terms, e.g. "$10 off their first order" */
  friendReward?: string;
  /** what the sender gets, in real terms, e.g. "$10 account credit" */
  yourReward?: string;
  /** what has to happen before either reward lands, e.g. "their first paid order" */
  qualifyingAction?: string;
  /** when the sender's reward arrives, e.g. "within 7 days of that order" */
  rewardTiming?: string;
  referralLink?: string;
  referralCode?: string;
  /** the note a friend receives — editable, in the sender's voice */
  defaultMessage?: string;
  /** the limits, printed at promise size — cap, expiry, exclusions */
  terms?: string[];
  invitations?: IntroductionInvitation[];
  onCopyLink?: (link: string) => void;
  footnote?: string;
  className?: string;
}

const DEFAULT_TERMS = [
  "Up to 10 rewarded introductions per person, per year. The cap is printed here, not discovered later.",
  "Credit expires 12 months after it lands. We email you 30 days before it does.",
  "Introducing yourself does not count, and neither does a second account with the same payment card.",
  "If your friend's first order is refunded, both credits are withdrawn — we say so now, not then.",
  "Your friend sees your name on their page. Nobody is introduced anonymously.",
];

const DEFAULT_INVITATIONS: IntroductionInvitation[] = [
  { id: "priya", name: "Priya", date: "2 Dec 2026", status: "reward-earned", note: "$10 credit landed 4 Dec" },
  { id: "tom", name: "Tom", date: "9 Dec 2026", status: "joined", note: "Waiting on a first paid order" },
  { id: "ana", name: "Ana", date: "14 Dec 2026", status: "sent" },
];

const STATUS_LABEL: Record<IntroductionInvitation["status"], string> = {
  sent: "Sent",
  joined: "Joined",
  "reward-earned": "Reward earned",
  expired: "Expired",
};

export function LetterOfIntroduction({
  kicker = "Referrals · a letter of introduction",
  heading = "Introduce a friend.",
  standfirst = "You are vouching for us to someone who trusts you. This page says exactly what they get, what you get, and what has to happen first — so the introduction is yours to make with a clear conscience.",
  senderName = "Maya",
  productName = "Ledger & Co.",
  friendReward = "$10 off their first order",
  yourReward = "$10 account credit",
  qualifyingAction = "their first paid order",
  rewardTiming = "within 7 days of that order",
  referralLink = "https://example.com/introduced-by/maya",
  referralCode = "MAYA-INTRODUCES",
  defaultMessage = "I've been using Ledger & Co. for our invoices and it has quietly saved me an hour a week. This link gets you $10 off your first order — no catch I could find, and I looked.",
  terms = DEFAULT_TERMS,
  invitations = DEFAULT_INVITATIONS,
  onCopyLink,
  footnote = "Demo letter: the link, code, and entries above are samples and nothing is sent. Wire the copy button and the mail link to your referral program — the rewards, cap, and expiry printed here should come from it, never from a guess.",
  className,
}: LetterOfIntroductionProps) {
  const [message, setMessage] = React.useState(defaultMessage);
  const [copied, setCopied] = React.useState<"idle" | "done" | "failed">("idle");

  async function copyLink() {
    onCopyLink?.(referralLink);
    try {
      await navigator.clipboard.writeText(referralLink);
      setCopied("done");
    } catch {
      setCopied("failed");
    }
  }

  const mailHref = `mailto:?subject=${encodeURIComponent(
    `An introduction to ${productName}`,
  )}&body=${encodeURIComponent(`${message}\n\n${referralLink}\n\n— ${senderName}`)}`;

  return (
    <section
      aria-label="Referral program"
      className={cn(
        "bg-[#f7f2e4] text-[#33261a] dark:bg-[#1c1611] dark:text-[#ece1cb]",
        className,
      )}
    >
      <div className="mx-auto max-w-3xl px-5 py-12 sm:px-8">
        <p className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-current pb-3 font-mono text-[11px] uppercase tracking-[0.18em]">
          <span>{kicker}</span>
          <span className="inline-block -rotate-2 border border-[#9e2b25] px-1.5 py-px font-bold text-[#9e2b25] dark:text-[#e08a7f]">
            By introduction
          </span>
        </p>
        <h2 className="mt-6 font-serif text-4xl leading-tight sm:text-5xl">{heading}</h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed opacity-80">{standfirst}</p>

        <div className="mt-8 grid gap-px border-2 border-current bg-current sm:grid-cols-2">
          <div className="bg-[#f7f2e4] p-5 dark:bg-[#1c1611]">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] opacity-70">
              Your friend receives
            </p>
            <p className="mt-2 font-serif text-3xl leading-snug">{friendReward}</p>
            <p className="mt-2 text-sm leading-relaxed opacity-80">
              Applied at their first checkout, with your name on the page so
              they know who sent them.
            </p>
          </div>
          <div className="bg-[#f7f2e4] p-5 dark:bg-[#1c1611]">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] opacity-70">
              You receive
            </p>
            <p className="mt-2 font-serif text-3xl leading-snug">{yourReward}</p>
            <p className="mt-2 text-sm leading-relaxed opacity-80">
              Account credit, not cash — it lands {rewardTiming}, after{" "}
              {qualifyingAction}. Not at signup, and we do not pretend
              otherwise.
            </p>
          </div>
        </div>

        <ol className="mt-8 divide-y divide-current/20 border-y border-current/30">
          {[
            ["I.", "You send the letter", "Copy your link, or open the note below in your own mail app and make it sound like you."],
            ["II.", "They arrive introduced", `Their page opens with your name and their ${friendReward.toLowerCase()} — no cold landing, no mystery discount.`],
            ["III.", "Both credits land", `After ${qualifyingAction}, your credit arrives ${rewardTiming}. The ledger below shows every step, including the ones still waiting.`],
          ].map(([numeral, title, detail]) => (
            <li key={numeral} className="flex gap-4 py-4">
              <span className="w-10 shrink-0 font-serif text-2xl italic">{numeral}</span>
              <span className="min-w-0">
                <span className="font-medium">{title}.</span>{" "}
                <span className="opacity-80">{detail}</span>
              </span>
            </li>
          ))}
        </ol>

        <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.18em] opacity-75">
          Your letter — edit it before it goes
        </p>
        <div className="mt-3 border-2 border-current p-5">
          <p className="font-serif text-lg italic">Dear friend,</p>
          <label className="sr-only" htmlFor="introduction-message">
            Message to your friend
          </label>
          <textarea
            id="introduction-message"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            rows={4}
            className="mt-3 w-full resize-y border border-current/40 bg-transparent p-3 leading-relaxed outline-none focus:border-current"
          />
          <p className="mt-3 font-serif text-lg italic">— {senderName}</p>

          <div className="mt-5 flex flex-wrap items-stretch gap-3">
            <p className="min-w-0 flex-1 break-all border border-dashed border-current/50 px-3 py-2.5 font-mono text-sm">
              {referralLink}
              <span className="mt-0.5 block text-xs uppercase tracking-[0.14em] opacity-70">
                Or the code {referralCode}
              </span>
            </p>
            <button
              type="button"
              onClick={copyLink}
              className="border-2 border-current px-5 py-2 font-mono text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#33261a] hover:text-[#f7f2e4] dark:hover:bg-[#ece1cb] dark:hover:text-[#1c1611]"
            >
              Copy the link
            </button>
            <a
              href={mailHref}
              className="border-2 border-[#9e2b25] bg-[#9e2b25] px-5 py-2.5 text-center font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#fdf6e9]"
            >
              Send by mail
            </a>
          </div>
          <p aria-live="polite" className="mt-3 text-sm opacity-80">
            {copied === "done"
              ? "Copied. Paste it wherever your friend actually reads."
              : copied === "failed"
                ? "Copying was blocked — select the link above and copy it by hand."
                : "We never ask for your contacts. One friend, chosen by you, at a time."}
          </p>
        </div>

        <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.18em] opacity-75">
          Introductions so far
        </p>
        {invitations.length === 0 ? (
          <p className="mt-3 border-t border-current/30 pt-4 text-sm opacity-75">
            None yet. The first name you introduce will be written here with
            its status — sent, joined, reward earned — never as a bare total.
          </p>
        ) : (
          <ul className="mt-3 divide-y divide-current/20 border-y border-current/30">
            {invitations.map((invitation, i) => (
              <li
                key={invitation.id}
                className="flex flex-wrap items-baseline gap-x-4 gap-y-1 py-3"
              >
                <span className="w-14 shrink-0 font-mono text-xs opacity-60">
                  LI-{String(i + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0 flex-1 break-words">
                  <span className="font-medium">{invitation.name}</span>{" "}
                  <span
                    className={cn(
                      "ml-1 inline-block -rotate-2 border px-1.5 py-px font-mono text-[10px] font-bold uppercase tracking-[0.14em]",
                      invitation.status === "expired"
                        ? "border-[#9e2b25] text-[#9e2b25] dark:text-[#e08a7f]"
                        : "border-current",
                    )}
                  >
                    {STATUS_LABEL[invitation.status]}
                  </span>
                  <span className="mt-0.5 block text-sm opacity-70">
                    Introduced {invitation.date}
                    {invitation.note ? ` · ${invitation.note}` : ""}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        )}

        <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.18em] opacity-75">
          The terms, in the same size type as the promise
        </p>
        <ul className="mt-3 list-disc space-y-1.5 border-t border-current/30 pt-4 pl-5 leading-relaxed">
          {terms.map((term) => (
            <li key={term}>{term}</li>
          ))}
        </ul>

        <p className="mt-8 border-t border-current/30 pt-4 text-sm opacity-70">{footnote}</p>
      </div>
    </section>
  );
}

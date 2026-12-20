import * as React from "react";
import { cn } from "../lib/utils";

/**
 * The Rent Book — a billing / subscription page staged as a
 * landlord's rent book. The four questions a billing page owes
 * you are answered on the first screen, in order: what plan
 * you are on, what you will be charged next and when, how much
 * of the plan you have used, and how to change or cancel.
 * Changing and cancelling sit side by side at exactly the same
 * weight — leaving is never a smaller, greyer link than
 * staying, and cancelling asks one plain question with the
 * consequences printed before the button, not a maze of
 * retention offers. Past payments are entries in the book,
 * each stamped paid, failed, or refunded. Flat ledger paper,
 * navy ink, and a red stamp. Static, except the leaving.
 */

export interface RentBookUsage {
  label: string;
  used: number;
  limit: number;
  /** e.g. "seats", "projects", "GB" */
  unit?: string;
  /** when the counter resets, e.g. "Resets 19 Jan" */
  resets?: string;
  /** what happens past the limit, in money, e.g. "$4 per extra seat" */
  overage?: string;
}

export interface RentBookPayment {
  id: string;
  date: string;
  description: string;
  amount: string;
  status: "paid" | "failed" | "refunded";
  /** receipt / invoice link — rendered only when present */
  receiptHref?: string;
}

export interface RentBookProps {
  kicker?: string;
  heading?: string;
  standfirst?: string;
  planName?: string;
  /** e.g. "$24" — printed with the interval, never alone */
  price?: string;
  interval?: string;
  /** e.g. "Tenant since March 2025" */
  since?: string;
  nextChargeDate?: string;
  nextChargeAmount?: string;
  /** e.g. "Visa ending 4242" */
  paymentMethod?: string;
  paymentMethodNote?: string;
  usage?: RentBookUsage[];
  payments?: RentBookPayment[];
  /** what cancelling actually does — printed before the button */
  cancelConsequences?: string[];
  /** last day of access if cancelled today, e.g. "18 January 2027" */
  accessUntil?: string;
  onChangePlan?: () => void;
  onUpdatePaymentMethod?: () => void;
  onCancel?: () => void;
  onResume?: () => void;
  footnote?: string;
  className?: string;
}

const DEFAULT_USAGE: RentBookUsage[] = [
  { label: "Seats", used: 7, limit: 10, unit: "seats", resets: "Counted daily", overage: "$4 per extra seat, billed next cycle" },
  { label: "Projects", used: 23, limit: 25, unit: "projects", resets: "Resets 19 Jan", overage: "New projects pause at the limit — nothing is deleted" },
  { label: "Storage", used: 41, limit: 100, unit: "GB", resets: "Resets 19 Jan", overage: "$0.10 per extra GB" },
];

const DEFAULT_PAYMENTS: RentBookPayment[] = [
  { id: "dec", date: "19 Dec 2026", description: "Studio plan — December", amount: "$24.00", status: "paid" },
  { id: "nov", date: "19 Nov 2026", description: "Studio plan — November", amount: "$24.00", status: "paid" },
  { id: "oct", date: "19 Oct 2026", description: "Studio plan — October, 2 extra seats", amount: "$32.00", status: "paid" },
  { id: "sep", date: "19 Sep 2026", description: "Studio plan — September", amount: "$24.00", status: "refunded" },
];

const DEFAULT_CONSEQUENCES = [
  "No further charges. The card on file is never billed again for this plan.",
  "Access continues until the date below — you have already paid for it.",
  "Your data stays readable for 90 days after that, then it is deleted.",
  "You can resume any time before access ends, at the same price.",
];

export function RentBook({
  kicker = "Billing · the rent book",
  heading = "The rent book.",
  standfirst = "What you are on, what you will be charged next and when, how much you have used, and how to leave — all on one page, in that order. Nothing here needs a support ticket.",
  planName = "Studio",
  price = "$24",
  interval = "per month",
  since = "Tenant since March 2025",
  nextChargeDate = "19 January 2027",
  nextChargeAmount = "$24.00",
  paymentMethod = "Visa ending 4242",
  paymentMethodNote = "Expires 08/2028",
  usage = DEFAULT_USAGE,
  payments = DEFAULT_PAYMENTS,
  cancelConsequences = DEFAULT_CONSEQUENCES,
  accessUntil = "18 January 2027",
  onChangePlan,
  onUpdatePaymentMethod,
  onCancel,
  onResume,
  footnote = "Demo book: the entries above are samples and no card is charged. Wire onChangePlan, onUpdatePaymentMethod, and onCancel to your billing provider — the dates and amounts printed here should come from it, never from a guess.",
  className,
}: RentBookProps) {
  const [confirming, setConfirming] = React.useState(false);
  const [cancelled, setCancelled] = React.useState(false);

  function confirmCancel() {
    onCancel?.();
    setConfirming(false);
    setCancelled(true);
  }

  function resume() {
    onResume?.();
    setCancelled(false);
  }

  return (
    <section
      aria-label="Billing and subscription"
      className={cn(
        "bg-[#f4f1e6] text-[#22304a] dark:bg-[#141a26] dark:text-[#e8e4d4]",
        className,
      )}
    >
      <div className="mx-auto max-w-3xl px-5 py-12 sm:px-8">
        <p className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-current pb-3 font-mono text-[11px] uppercase tracking-[0.18em]">
          <span>{kicker}</span>
          <span
            className={cn(
              "inline-block -rotate-2 border px-1.5 py-px font-bold",
              cancelled
                ? "border-[#b23a2e] text-[#b23a2e] dark:text-[#e0705f]"
                : "border-current",
            )}
          >
            {cancelled ? "Cancelled" : "In good standing"}
          </span>
        </p>
        <h2 className="mt-6 font-serif text-4xl leading-tight sm:text-5xl">{heading}</h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed opacity-80">{standfirst}</p>

        <div className="mt-8 flex flex-wrap items-baseline gap-x-6 gap-y-2 border-y border-current/30 py-5">
          <div className="min-w-0 flex-1">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] opacity-70">
              Current tenancy
            </p>
            <p className="mt-1 font-serif text-3xl">
              {planName} <span className="text-xl opacity-70">· {since}</span>
            </p>
          </div>
          <p className="font-serif text-3xl tabular-nums">
            {price}
            <span className="ml-2 font-mono text-xs uppercase tracking-[0.14em] opacity-70">
              {interval}
            </span>
          </p>
        </div>

        <div className="mt-6 border-2 border-current p-5" aria-live="polite">
          {cancelled ? (
            <>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#b23a2e] dark:text-[#e0705f]">
                No next charge
              </p>
              <p className="mt-2 font-serif text-2xl leading-snug">
                Cancelled. Access runs until {accessUntil}, and the card on file
                will not be billed again.
              </p>
              <button
                type="button"
                onClick={resume}
                className="mt-4 border-2 border-current px-5 py-2 font-mono text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#22304a] hover:text-[#f4f1e6] dark:hover:bg-[#e8e4d4] dark:hover:text-[#141a26]"
              >
                Resume the plan
              </button>
            </>
          ) : (
            <>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] opacity-70">
                Next rent due
              </p>
              <p className="mt-2 font-serif text-2xl leading-snug">
                {nextChargeAmount} on {nextChargeDate}, to the {paymentMethod}.
              </p>
              <p className="mt-2 text-sm leading-relaxed opacity-80">
                That is the whole charge — plan, tax, and any overage listed
                below. Cancel before {nextChargeDate} and it never happens.
              </p>
            </>
          )}
        </div>

        <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.18em] opacity-75">
          What you have used
        </p>
        <ul className="mt-3 divide-y divide-current/20 border-y border-current/30">
          {usage.map((row) => {
            const pct = row.limit > 0 ? Math.min(100, (row.used / row.limit) * 100) : 0;
            const over = row.used > row.limit;
            return (
              <li key={row.label} className="py-4">
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span className="min-w-0 flex-1 break-words font-medium">{row.label}</span>
                  <span className="font-mono text-sm tabular-nums">
                    {row.used} of {row.limit}
                    {row.unit ? ` ${row.unit}` : ""}
                  </span>
                </div>
                <div
                  className="mt-2 h-2 border border-current/50"
                  role="progressbar"
                  aria-label={`${row.label}: ${row.used} of ${row.limit}${row.unit ? ` ${row.unit}` : ""}`}
                  aria-valuenow={row.used}
                  aria-valuemin={0}
                  aria-valuemax={row.limit}
                >
                  <div
                    className={cn(
                      "h-full",
                      over ? "bg-[#b23a2e]" : "bg-[#22304a] dark:bg-[#e8e4d4]",
                    )}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <p className="mt-2 text-sm opacity-75">
                  {[row.resets, row.overage].filter(Boolean).join(" · ")}
                </p>
              </li>
            );
          })}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <p className="min-w-0 flex-1 break-words text-sm">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] opacity-70">
              Card on file{" "}
            </span>
            <span className="font-medium">{paymentMethod}</span>
            {paymentMethodNote ? <span className="opacity-75"> · {paymentMethodNote}</span> : null}
          </p>
          <button
            type="button"
            onClick={onUpdatePaymentMethod}
            className="border-2 border-current px-5 py-2 font-mono text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#22304a] hover:text-[#f4f1e6] dark:hover:bg-[#e8e4d4] dark:hover:text-[#141a26]"
          >
            Update card
          </button>
        </div>

        <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.18em] opacity-75">
          Past entries — every charge, stamped
        </p>
        {payments.length === 0 ? (
          <p className="mt-3 border-t border-current/30 pt-4 text-sm opacity-75">
            No entries yet. The first charge will be written here the day it
            happens — not before, and never without a line in the book.
          </p>
        ) : (
          <ul className="mt-3 divide-y divide-current/20 border-y border-current/30">
            {payments.map((payment, i) => (
              <li key={payment.id} className="flex flex-wrap items-baseline gap-x-4 gap-y-1 py-3">
                <span className="w-14 shrink-0 font-mono text-xs opacity-60">
                  RB-{String(i + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0 flex-1 break-words">
                  <span className="font-medium">{payment.description}</span>{" "}
                  <span
                    className={cn(
                      "ml-1 inline-block -rotate-2 border px-1.5 py-px font-mono text-[10px] font-bold uppercase tracking-[0.14em]",
                      payment.status === "paid"
                        ? "border-current"
                        : "border-[#b23a2e] text-[#b23a2e] dark:text-[#e0705f]",
                    )}
                  >
                    {payment.status}
                  </span>
                  <span className="mt-0.5 block text-sm opacity-70">{payment.date}</span>
                </span>
                <span className="font-mono text-sm tabular-nums">{payment.amount}</span>
                {payment.receiptHref ? (
                  <a
                    href={payment.receiptHref}
                    className="font-mono text-xs uppercase tracking-[0.12em] underline underline-offset-4 opacity-70 hover:opacity-100"
                  >
                    Receipt
                  </a>
                ) : null}
              </li>
            ))}
          </ul>
        )}

        {!cancelled ? (
          confirming ? (
            <div className="mt-8 border-2 border-[#b23a2e] p-5">
              <p className="font-serif text-2xl">Before you hand back the keys</p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed opacity-90">
                {cancelConsequences.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <p className="mt-3 text-sm opacity-80">
                Access until <strong>{accessUntil}</strong>. That is the whole
                of it — no survey, no phone call, no second screen.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={confirmCancel}
                  className="flex-1 border-2 border-[#b23a2e] bg-[#b23a2e] px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#fdf6e9]"
                >
                  Confirm cancellation
                </button>
                <button
                  type="button"
                  onClick={() => setConfirming(false)}
                  className="flex-1 border-2 border-current px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#22304a] hover:text-[#f4f1e6] dark:hover:bg-[#e8e4d4] dark:hover:text-[#141a26]"
                >
                  Keep the plan
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onChangePlan}
                className="flex-1 border-2 border-current px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#22304a] hover:text-[#f4f1e6] dark:hover:bg-[#e8e4d4] dark:hover:text-[#141a26]"
              >
                Change plan
              </button>
              <button
                type="button"
                onClick={() => setConfirming(true)}
                className="flex-1 border-2 border-current px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#22304a] hover:text-[#f4f1e6] dark:hover:bg-[#e8e4d4] dark:hover:text-[#141a26]"
              >
                Cancel subscription
              </button>
            </div>
          )
        ) : null}

        <p className="mt-8 border-t border-current/30 pt-4 text-sm opacity-70">{footnote}</p>
      </div>
    </section>
  );
}

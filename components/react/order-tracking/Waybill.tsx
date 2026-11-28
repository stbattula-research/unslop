import * as React from "react";
import { cn } from "../lib/utils";

/**
 * The Waybill — an order-tracking page staged as a freight waybill.
 * The parcel's journey is a manifest of carrier scans: each leg is
 * dated, timed, and placed, and the last confirmed scan is marked
 * HERE. The delivery date is printed as the carrier's estimate, not
 * a promise. Between two scans the page says so plainly — "nothing
 * since" — instead of inventing a live map pin or a location the
 * carrier never reported. A scan is a fact; everything between two
 * scans is a guess, and a waybill does not print guesses. Flat
 * waybill paper/ink/kraft, static. A waybill is printed, so it stays
 * on paper in both modes, by genre.
 */

export type WaybillStatus =
  | "in-transit"
  | "out-for-delivery"
  | "delivered"
  | "delayed"
  | "exception";

export interface WaybillLeg {
  /** e.g. "Nov 26, 2026" — the day the carrier scanned the parcel */
  date: string;
  /** e.g. "2:18 PM" — the scan time, carrier-local */
  time: string;
  /** e.g. "Fort Worth, TX" — where the scan happened */
  place: string;
  /** e.g. "Arrived at the sorting hub" — the scan, in plain words */
  event: string;
  /** false for legs that have not happened yet — printed, not faked */
  scanned: boolean;
  /** e.g. "Held for the morning sort" — only when the carrier said so */
  note?: string;
}

export interface WaybillItem {
  /** e.g. "Canvas tote — Natural" */
  name: string;
  qty: number;
}

export interface WaybillProps {
  kicker?: string;
  heading?: string;
  standfirst?: string;
  /** e.g. "1042" — the order number, not the tracking number */
  orderNumber?: string;
  /** e.g. "Prairie Freight Lines" */
  carrier?: string;
  /** e.g. "PFL-8841204471" */
  trackingNumber?: string;
  status?: WaybillStatus;
  /** e.g. "Friday, December 4" — the carrier's estimate, never a promise */
  estimatedDelivery?: string;
  /** masked to city and state, e.g. "Aubrey, TX" — never a full address */
  destination?: string;
  legs?: WaybillLeg[];
  items?: WaybillItem[];
  /** where to go when something is wrong, e.g. "/support" */
  supportHref?: string;
  footnote?: string;
  className?: string;
}

const STATUS_LABELS: Record<WaybillStatus, string> = {
  "in-transit": "IN TRANSIT",
  "out-for-delivery": "OUT FOR DELIVERY",
  delivered: "DELIVERED",
  delayed: "DELAYED",
  exception: "EXCEPTION",
};

const DEFAULT_LEGS: WaybillLeg[] = [
  {
    date: "Nov 24, 2026",
    time: "9:12 AM",
    place: "Dallas, TX",
    event: "Order received at the warehouse",
    scanned: true,
  },
  {
    date: "Nov 24, 2026",
    time: "4:40 PM",
    place: "Dallas, TX",
    event: "Packed and labeled",
    scanned: true,
  },
  {
    date: "Nov 25, 2026",
    time: "7:05 AM",
    place: "Dallas, TX",
    event: "Departed the depot",
    scanned: true,
  },
  {
    date: "Nov 26, 2026",
    time: "2:18 PM",
    place: "Fort Worth, TX",
    event: "Arrived at the sorting hub",
    scanned: true,
    note: "Held for the morning sort — the next scan comes at dispatch.",
  },
  {
    date: "—",
    time: "—",
    place: "On the road",
    event: "Out for delivery",
    scanned: false,
  },
  {
    date: "—",
    time: "—",
    place: "Aubrey, TX",
    event: "Delivered",
    scanned: false,
  },
];

const DEFAULT_ITEMS: WaybillItem[] = [
  { name: "Canvas tote — Natural", qty: 1 },
  { name: "Field notebook — Ruled", qty: 2 },
];

export function Waybill({
  kicker = "Tracking · one waybill, every scan named",
  heading = "Where your order is, and when it should arrive.",
  standfirst = "A scan is a fact. Everything between two scans is a guess, and a waybill does not print guesses. Below is every scan the carrier has reported, in order — and where the trail goes quiet, it says so.",
  orderNumber = "1042",
  carrier = "Prairie Freight Lines",
  trackingNumber = "PFL-8841204471",
  status = "in-transit",
  estimatedDelivery = "Friday, December 4",
  destination = "Aubrey, TX",
  legs = DEFAULT_LEGS,
  items = DEFAULT_ITEMS,
  supportHref = "/support",
  footnote = "Sample waybill — order, carrier, dates, and places are placeholders. Wire them to the carrier's scans; never invent a scan the carrier did not report.",
  className,
}: WaybillProps) {
  const scannedLegs = legs.filter((leg) => leg.scanned);
  const lastScan = scannedLegs[scannedLegs.length - 1];
  const delivered = status === "delivered";

  return (
    <section
      aria-label="Order tracking"
      className={cn(
        "bg-[#f5efe0] font-serif text-[#201a15] antialiased",
        className,
      )}
    >
      <div className="mx-auto max-w-2xl px-5 py-8">
        <div className="border-b-4 border-double border-[#201a15] pb-5">
          <p className="m-0 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.25em] text-[#7c4a21]">
            {kicker}
          </p>
          <h2 className="mt-2 text-4xl leading-tight font-black">
            {heading}
          </h2>
          <p className="mt-3 max-w-[36rem] text-base leading-relaxed text-[#201a15]/80">
            {standfirst}
          </p>
          <p className="mt-4 font-mono text-sm">
            <span className="font-bold">{carrier}</span>
            <span className="mx-2 text-[#201a15]/40">·</span>
            <span>Waybill Nº {trackingNumber}</span>
            <span className="mx-2 text-[#201a15]/40">·</span>
            <span>Order #{orderNumber}</span>
          </p>
        </div>

        <div className="relative mt-6 border-2 border-[#201a15] bg-[#faf6ea] p-5 sm:p-6">
          <p
            aria-label={`Status: ${STATUS_LABELS[status]}`}
            className={cn(
              "pointer-events-none absolute -top-3 right-4 rotate-3 border-2 px-2 py-0.5 font-mono text-xs font-bold tracking-[0.2em] uppercase",
              delivered
                ? "border-[#2f5d3a] text-[#2f5d3a]"
                : status === "delayed" || status === "exception"
                  ? "border-[#7c2d12] text-[#7c2d12]"
                  : "border-[#7c4a21] text-[#7c4a21]",
            )}
          >
            {STATUS_LABELS[status]}
          </p>

          <p className="m-0 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.25em] text-[#7c4a21]">
            Estimated delivery
          </p>
          <p className="mt-1 text-3xl leading-tight font-black">
            {estimatedDelivery}
          </p>
          <p className="mt-1 text-sm text-[#201a15]/70 italic">
            The carrier&rsquo;s estimate, not a promise. It moves when the
            scans move.
          </p>

          <div className="mt-5 border-t border-[#201a15]/20 pt-4">
            <p className="m-0 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.25em] text-[#7c4a21]">
              The manifest
            </p>
            <ol className="mt-3 list-none border-l-2 border-[#201a15]/30 pl-5">
              {legs.map((leg, i) => (
                <li key={i} className="relative pb-5 last:pb-0">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-1.5 -left-[1.7rem] h-2.5 w-2.5 rounded-full border-2 border-[#201a15]",
                      leg.scanned ? "bg-[#7c4a21]" : "bg-[#faf6ea]",
                    )}
                  />
                  <p className="m-0 flex flex-wrap items-baseline gap-x-3">
                    <span className="font-mono text-xs font-bold tracking-wide uppercase">
                      {leg.scanned
                        ? `${leg.date} · ${leg.time}`
                        : "Not yet scanned"}
                    </span>
                    <span className="font-mono text-xs tracking-wide uppercase text-[#201a15]/60">
                      {leg.place}
                    </span>
                    {leg.scanned && leg === lastScan && !delivered && (
                      <span className="font-mono text-[0.6875rem] font-bold tracking-[0.2em] text-[#7c4a21] uppercase">
                        ← Here
                      </span>
                    )}
                  </p>
                  <p
                    className={cn(
                      "mt-0.5 text-lg leading-snug font-bold",
                      !leg.scanned && "text-[#201a15]/45",
                    )}
                  >
                    {leg.event}
                  </p>
                  {leg.note && leg.scanned && (
                    <p className="mt-0.5 text-sm text-[#201a15]/70 italic">
                      {leg.note}
                    </p>
                  )}
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-5 border-t border-dashed border-[#201a15]/40 pt-4">
            {delivered && lastScan ? (
              <p className="m-0 text-sm leading-relaxed">
                Delivered {lastScan.date} at {lastScan.time}, {lastScan.place}.
                The waybill is closed.
              </p>
            ) : lastScan ? (
              <p className="m-0 text-sm leading-relaxed">
                Last scan {lastScan.date}, {lastScan.time} — {lastScan.place}.
                Nothing since. The parcel is between {lastScan.place} and{" "}
                {destination}, and we will not guess where.
              </p>
            ) : (
              <p className="m-0 text-sm leading-relaxed">
                No scans yet. The carrier has the parcel on paper and nothing
                more — the first scan appears here when it happens.
              </p>
            )}
          </div>

          <div className="mt-5 border-t border-[#201a15]/20 pt-4">
            <p className="m-0 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.25em] text-[#7c4a21]">
              In this shipment · going to {destination}
            </p>
            <ul className="mt-2 list-none">
              {items.map((item, i) => (
                <li
                  key={i}
                  className="flex flex-wrap justify-between gap-x-4 border-b border-dashed border-[#201a15]/20 py-1.5 text-base last:border-b-0"
                >
                  <span>{item.name}</span>
                  <span className="font-mono text-sm">× {item.qty}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm leading-relaxed">
              Something wrong with this delivery?{" "}
              <a
                href={supportHref}
                className="font-bold text-[#7c4a21] underline underline-offset-2"
              >
                Talk to us about order #{orderNumber}
              </a>{" "}
              — the order number travels with the message, so nobody has to
              ask for it twice.
            </p>
          </div>
        </div>

        <p className="mt-4 text-center font-mono text-xs leading-relaxed text-[#201a15]/50">
          {footnote}
        </p>
      </div>
    </section>
  );
}

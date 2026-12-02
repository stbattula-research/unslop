import * as React from "react";
import { cn } from "../lib/utils";

/**
 * The Appointment Book — appointment booking staged as a desk diary.
 * The book opens on the first day that has a free slot, and the first
 * open slot is already pencilled in — the visitor picks a time that
 * exists instead of requesting one and waiting for an answer. Slots
 * that are taken stay printed in the book, struck through and marked
 * TAKEN, because a diary that hides its full pages is lying about
 * the day. Details come last and number three — a name, an email, a
 * phone — and there is no account to create, before or after. The
 * confirmation is the entry itself, written into the book in place
 * with a BOOKED stamp, the time zone printed next to the time, and
 * the reschedule and cancel lines printed underneath, so nobody has
 * to phone during business hours to move a booking. Flat diary
 * paper/ink/ledger-green, static except for the booking itself. A
 * diary is printed, so it stays on paper in both modes, by genre.
 */

export interface AppointmentService {
  /** e.g. "cut-and-finish" — the key the integrator books against */
  id: string;
  /** e.g. "Cut & finish" — the plain name, not the internal code */
  name: string;
  /** e.g. "Wash, cut, and a finish that holds" */
  detail: string;
  /** e.g. 45 — the length, printed before anyone commits */
  minutes: number;
  /** e.g. "$48" — the price, printed before the form, never after */
  price: string;
  /** the one clients pick most often — the safe default, stamped */
  mostBooked?: boolean;
}

export type DayPart = "morning" | "afternoon" | "evening";

export interface AppointmentSlot {
  /** e.g. "9:45 AM" — the slot, in the printed time zone */
  time: string;
  part: DayPart;
  /** false for a slot that is already taken — printed, not hidden */
  open: boolean;
}

export interface AppointmentDay {
  /** e.g. "Wed, Dec 2" — the day the book is open on */
  label: string;
  /** e.g. "2026-12-02" — the date the integrator books against */
  date: string;
  slots: AppointmentSlot[];
}

export interface AppointmentBookProps {
  kicker?: string;
  heading?: string;
  standfirst?: string;
  /** e.g. "Juniper Studio" */
  businessName?: string;
  /** e.g. "All times Central" — printed next to every slot */
  timezone?: string;
  services?: AppointmentService[];
  days?: AppointmentDay[];
  /** e.g. "Free to move or cancel up to 24 hours before" */
  cancelPolicy?: string;
  /** where a booked visitor goes to move the booking, e.g. "/reschedule" */
  rescheduleHref?: string;
  /** where a booked visitor goes to cancel, e.g. "/cancel" */
  cancelHref?: string;
  /** called with the booking when the visitor writes it in the book */
  onBook?: (booking: {
    serviceId: string;
    date: string;
    time: string;
    name: string;
    email: string;
    phone: string;
  }) => void;
  footnote?: string;
  className?: string;
}

const PART_LABELS: Record<DayPart, string> = {
  morning: "Morning",
  afternoon: "Afternoon",
  evening: "Evening",
};

const PART_ORDER: DayPart[] = ["morning", "afternoon", "evening"];

const DEFAULT_SERVICES: AppointmentService[] = [
  {
    id: "cut-and-finish",
    name: "Cut & finish",
    detail: "Wash, cut, and a finish that holds.",
    minutes: 45,
    price: "$48",
    mostBooked: true,
  },
  {
    id: "colour",
    name: "Colour",
    detail: "Full colour, gloss, and a cut to match.",
    minutes: 90,
    price: "$95",
  },
  {
    id: "consultation",
    name: "Consultation",
    detail: "Talk it through first. No scissors, no charge.",
    minutes: 30,
    price: "Free",
  },
];

const DEFAULT_DAYS: AppointmentDay[] = [
  {
    label: "Wed, Dec 2",
    date: "2026-12-02",
    slots: [
      { time: "9:00 AM", part: "morning", open: false },
      { time: "9:45 AM", part: "morning", open: true },
      { time: "10:30 AM", part: "morning", open: false },
      { time: "11:15 AM", part: "morning", open: true },
      { time: "1:00 PM", part: "afternoon", open: true },
      { time: "1:45 PM", part: "afternoon", open: false },
      { time: "2:30 PM", part: "afternoon", open: true },
      { time: "4:00 PM", part: "afternoon", open: true },
      { time: "5:30 PM", part: "evening", open: false },
      { time: "6:15 PM", part: "evening", open: true },
    ],
  },
  {
    label: "Thu, Dec 3",
    date: "2026-12-03",
    slots: [
      { time: "9:00 AM", part: "morning", open: true },
      { time: "9:45 AM", part: "morning", open: true },
      { time: "10:30 AM", part: "morning", open: true },
      { time: "1:00 PM", part: "afternoon", open: true },
      { time: "2:30 PM", part: "afternoon", open: false },
      { time: "3:15 PM", part: "afternoon", open: true },
      { time: "5:30 PM", part: "evening", open: true },
      { time: "6:15 PM", part: "evening", open: false },
    ],
  },
  {
    label: "Fri, Dec 4",
    date: "2026-12-04",
    slots: [
      { time: "9:00 AM", part: "morning", open: false },
      { time: "10:30 AM", part: "morning", open: true },
      { time: "1:00 PM", part: "afternoon", open: true },
      { time: "1:45 PM", part: "afternoon", open: true },
      { time: "3:15 PM", part: "afternoon", open: true },
      { time: "5:30 PM", part: "evening", open: true },
    ],
  },
  {
    label: "Sat, Dec 5",
    date: "2026-12-05",
    slots: [
      { time: "9:00 AM", part: "morning", open: true },
      { time: "9:45 AM", part: "morning", open: true },
      { time: "10:30 AM", part: "morning", open: true },
      { time: "11:15 AM", part: "morning", open: true },
      { time: "1:00 PM", part: "afternoon", open: false },
      { time: "2:30 PM", part: "afternoon", open: true },
    ],
  },
];

function firstOpenDay(days: AppointmentDay[]): number {
  const idx = days.findIndex((day) =>
    day.slots.some((slot) => slot.open),
  );
  return idx === -1 ? 0 : idx;
}

function firstOpenSlot(day: AppointmentDay): string | null {
  const slot = day.slots.find((s) => s.open);
  return slot ? slot.time : null;
}

export function AppointmentBook({
  kicker = "Booking · the diary, open on the next free page",
  heading = "Pick a time that exists. Write your name under it.",
  standfirst = "The book is open on the first day with a free slot, and the first open slot is already pencilled in. Taken times stay printed — struck through, not hidden — because a diary that hides its full pages is lying about the day. Three details at the end, no account, and the entry is yours the moment you write it in.",
  businessName = "Juniper Studio",
  timezone = "All times Central",
  services = DEFAULT_SERVICES,
  days = DEFAULT_DAYS,
  cancelPolicy = "Free to move or cancel up to 24 hours before. After that, call the shop — the book will not charge you for a day you could not make.",
  rescheduleHref = "/reschedule",
  cancelHref = "/cancel",
  onBook,
  footnote = "Sample book — services, days, and slots are placeholders. Wire them to the real calendar; never show a slot you cannot honour.",
  className,
}: AppointmentBookProps) {
  const defaultService =
    services.find((s) => s.mostBooked) ?? services[0];
  const [serviceId, setServiceId] = React.useState<string>(
    defaultService ? defaultService.id : "",
  );
  const [dayIndex, setDayIndex] = React.useState<number>(() =>
    firstOpenDay(days),
  );
  const [slotTime, setSlotTime] = React.useState<string | null>(() =>
    firstOpenSlot(days[firstOpenDay(days)]),
  );
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [booked, setBooked] = React.useState(false);

  const service = services.find((s) => s.id === serviceId) ?? services[0];
  const day = days[dayIndex] ?? days[0];
  const openCount = (d: AppointmentDay) =>
    d.slots.filter((s) => s.open).length;

  const chooseDay = (idx: number) => {
    setDayIndex(idx);
    setSlotTime(firstOpenSlot(days[idx]));
  };

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!service || !day || !slotTime) return;
    if (!name.trim() || !email.trim() || !phone.trim()) return;
    onBook?.({
      serviceId: service.id,
      date: day.date,
      time: slotTime,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
    });
    setBooked(true);
  };

  return (
    <section
      aria-label="Book an appointment"
      className={cn(
        "bg-[#f6f1e3] font-serif text-[#221c14] antialiased",
        className,
      )}
    >
      <div className="mx-auto max-w-3xl px-5 py-8">
        <div className="border-b-4 border-double border-[#221c14] pb-5">
          <p className="m-0 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.25em] text-[#2f5d3a]">
            {kicker}
          </p>
          <h2 className="mt-2 text-4xl leading-tight font-black">
            {heading}
          </h2>
          <p className="mt-3 max-w-[36rem] text-base leading-relaxed text-[#221c14]/80">
            {standfirst}
          </p>
          <p className="mt-4 font-mono text-sm">
            <span className="font-bold">{businessName}</span>
            <span className="mx-2 text-[#221c14]/40">·</span>
            <span>{timezone}</span>
          </p>
        </div>

        <div className="relative mt-6 border-2 border-[#221c14] bg-[#fbf7ec] p-5 sm:p-6">
          {booked && service && day && slotTime ? (
            <div role="status">
              <p className="pointer-events-none absolute -top-3 right-4 rotate-3 border-2 border-[#2f5d3a] bg-[#fbf7ec] px-2 py-0.5 font-mono text-xs font-bold tracking-[0.2em] text-[#2f5d3a] uppercase">
                Booked
              </p>
              <p className="m-0 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.25em] text-[#2f5d3a]">
                Written in the book
              </p>
              <p className="mt-1 text-3xl leading-tight font-black">
                {day.label} · {slotTime}
              </p>
              <p className="mt-1 text-lg leading-snug font-bold">
                {service.name} — {service.minutes} minutes, {service.price}
              </p>
              <p className="mt-2 text-base leading-relaxed">
                For {name.trim()}, at {businessName}. A confirmation is on
                its way to {email.trim()} with the date, the time, and a
                link to add it to your calendar.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#221c14]/70 italic">
                {cancelPolicy}
              </p>
              <p className="mt-3 text-sm leading-relaxed">
                Something changed?{" "}
                <a
                  href={rescheduleHref}
                  className="font-bold text-[#2f5d3a] underline underline-offset-2"
                >
                  Move it
                </a>{" "}
                or{" "}
                <a
                  href={cancelHref}
                  className="font-bold text-[#2f5d3a] underline underline-offset-2"
                >
                  cancel it
                </a>{" "}
                — no phone call, no account, no waiting for office hours.
              </p>
              <button
                type="button"
                onClick={() => setBooked(false)}
                className="mt-4 cursor-pointer border-2 border-[#221c14] bg-[#221c14] px-4 py-2 font-mono text-sm font-bold text-[#fbf7ec] uppercase tracking-wide"
              >
                Book another time →
              </button>
            </div>
          ) : (
            <form onSubmit={handleBook}>
              <p className="m-0 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.25em] text-[#2f5d3a]">
                1 · What are you booking
              </p>
              <ul className="mt-3 list-none">
                {services.map((s) => {
                  const chosen = s.id === serviceId;
                  return (
                    <li key={s.id} className="border-b border-dashed border-[#221c14]/25 last:border-b-0">
                      <button
                        type="button"
                        aria-pressed={chosen}
                        onClick={() => setServiceId(s.id)}
                        className={cn(
                          "flex w-full cursor-pointer flex-wrap items-baseline justify-between gap-x-4 py-3 text-left",
                          chosen && "bg-[#221c14]/5",
                        )}
                      >
                        <span className="min-w-0 flex-1">
                          <span className="block text-xl leading-snug font-bold">
                            {s.name}
                            {s.mostBooked && (
                              <span className="ml-2 border border-[#2f5d3a] px-1.5 py-0.5 align-middle font-mono text-[0.625rem] font-bold tracking-[0.15em] text-[#2f5d3a] uppercase">
                                Most booked
                              </span>
                            )}
                          </span>
                          <span className="mt-0.5 block text-sm text-[#221c14]/70 italic">
                            {s.detail}
                          </span>
                        </span>
                        <span className="shrink-0 font-mono text-sm font-bold">
                          {s.minutes} min · {s.price}
                        </span>
                        <span className="shrink-0 font-mono text-sm font-bold text-[#2f5d3a]">
                          {chosen ? "✓ Chosen" : "Choose →"}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <p className="mt-6 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.25em] text-[#2f5d3a]">
                2 · Which day
              </p>
              <div
                className="mt-3 flex flex-wrap gap-2"
                role="group"
                aria-label="Choose a day"
              >
                {days.map((d, i) => {
                  const open = openCount(d);
                  const chosen = i === dayIndex;
                  return (
                    <button
                      key={d.date}
                      type="button"
                      aria-pressed={chosen}
                      disabled={open === 0}
                      onClick={() => chooseDay(i)}
                      className={cn(
                        "min-w-0 cursor-pointer border-2 px-3 py-2 text-left",
                        chosen
                          ? "border-[#221c14] bg-[#221c14] text-[#fbf7ec]"
                          : "border-[#221c14]/40 bg-transparent text-[#221c14]",
                        open === 0 && "cursor-not-allowed opacity-40 line-through",
                      )}
                    >
                      <span className="block font-mono text-sm font-bold">
                        {d.label}
                      </span>
                      <span className="block font-mono text-xs">
                        {open === 0
                          ? "Full — no slots"
                          : `${open} slot${open === 1 ? "" : "s"} open`}
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="mt-6 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.25em] text-[#2f5d3a]">
                3 · What time · {timezone}
              </p>
              {day && (
                <div className="mt-3">
                  {PART_ORDER.map((part) => {
                    const partSlots = day.slots.filter(
                      (s) => s.part === part,
                    );
                    if (partSlots.length === 0) return null;
                    return (
                      <div key={part} className="mt-3 first:mt-0">
                        <p className="m-0 font-mono text-xs font-bold tracking-[0.15em] text-[#221c14]/60 uppercase">
                          {PART_LABELS[part]}
                        </p>
                        <div className="mt-1.5 flex flex-wrap gap-2">
                          {partSlots.map((slot) => {
                            const chosen = slot.time === slotTime;
                            const isFirstOpen =
                              slot.open &&
                              firstOpenSlot(day) === slot.time;
                            return (
                              <button
                                key={slot.time}
                                type="button"
                                aria-pressed={chosen}
                                disabled={!slot.open}
                                onClick={() => setSlotTime(slot.time)}
                                className={cn(
                                  "min-w-0 cursor-pointer border-2 px-3 py-1.5 font-mono text-sm font-bold",
                                  chosen
                                    ? "border-[#221c14] bg-[#221c14] text-[#fbf7ec]"
                                    : "border-[#221c14]/40 bg-transparent text-[#221c14]",
                                  !slot.open &&
                                    "cursor-not-allowed line-through opacity-45",
                                )}
                              >
                                {slot.time}
                                {!slot.open
                                  ? " · Taken"
                                  : isFirstOpen
                                    ? " · First open"
                                    : ""}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                  {openCount(day) === 0 && (
                    <p className="mt-2 text-sm text-[#221c14]/70 italic">
                      This day is full. Pick another day — the book does not
                      invent slots.
                    </p>
                  )}
                </div>
              )}

              <p className="mt-6 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.25em] text-[#2f5d3a]">
                4 · Your name in the book
              </p>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                <label className="block min-w-0">
                  <span className="mb-1 block font-mono text-xs font-bold tracking-wide uppercase">
                    Name
                  </span>
                  <input
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Ada Lovelace"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full min-w-0 box-border border-2 border-[#221c14]/40 bg-transparent px-3 py-2 font-serif text-base text-[#221c14] placeholder:text-[#221c14]/40 focus:border-[#221c14] focus:outline-none"
                  />
                </label>
                <label className="block min-w-0">
                  <span className="mb-1 block font-mono text-xs font-bold tracking-wide uppercase">
                    Email, for the confirmation
                  </span>
                  <input
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full min-w-0 box-border border-2 border-[#221c14]/40 bg-transparent px-3 py-2 font-serif text-base text-[#221c14] placeholder:text-[#221c14]/40 focus:border-[#221c14] focus:outline-none"
                  />
                </label>
                <label className="block min-w-0">
                  <span className="mb-1 block font-mono text-xs font-bold tracking-wide uppercase">
                    Phone, for the reminder
                  </span>
                  <input
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="(555) 010-2030"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full min-w-0 box-border border-2 border-[#221c14]/40 bg-transparent px-3 py-2 font-serif text-base text-[#221c14] placeholder:text-[#221c14]/40 focus:border-[#221c14] focus:outline-none"
                  />
                </label>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#221c14]/70 italic">
                Three fields, that is all. We use them to confirm your
                appointment and remind you the day before — nothing else,
                and no account is created.
              </p>

              <button
                type="submit"
                disabled={!service || !day || !slotTime}
                className="mt-4 w-full cursor-pointer border-2 border-[#221c14] bg-[#221c14] px-4 py-3 font-mono text-base font-bold text-[#fbf7ec] uppercase tracking-wide disabled:cursor-not-allowed disabled:opacity-40"
              >
                Write it in the book →{" "}
                {service && day && slotTime
                  ? `${service.name} · ${day.label} · ${slotTime}`
                  : "pick a time first"}
              </button>
              <p className="mt-2 text-sm leading-relaxed text-[#221c14]/70 italic">
                {cancelPolicy}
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

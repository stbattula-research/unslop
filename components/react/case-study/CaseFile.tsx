import * as React from "react";
import { cn } from "../lib/utils";

/**
 * The Case File — a case study staged as a detective's case file.
 * The verdict comes first, because that is what a buyer reads: three
 * numbers, each with its measurement window and its source, before a
 * word of story. Then the file itself — the situation, the
 * intervention, and the result, filed as exhibits — a before-and-after
 * table, a sworn statement in the client's own words, and a line
 * saying what the file does not prove. No hero image, no logo wall,
 * no "transformed" copy. Flat case-file paper/ink/case-red, static.
 * A case file is printed, so it stays on paper in both modes,
 * by genre.
 */

export interface VerdictMetric {
  /** e.g. "14 days → 3 days" — the outcome, in the client's own units */
  value: string;
  /** e.g. "New-broker onboarding time" */
  label: string;
  /** e.g. "Measured Jan–Jun 2026, from the client's own support logs" */
  source: string;
}

export interface Exhibit {
  /** e.g. "EXHIBIT A" — the file number, printed on every exhibit */
  id: string;
  /** e.g. "The situation" */
  title: string;
  /** the exhibit's paragraphs, in plain language */
  body: string[];
}

export interface BeforeAfterRow {
  /** e.g. "New-broker onboarding time" */
  metric: string;
  /** e.g. "14 days" */
  before: string;
  /** e.g. "3 days" */
  after: string;
  /** e.g. "Jan–Jun 2026 · support logs" — where the numbers come from */
  measured: string;
}

export interface CaseFileProps {
  kicker?: string;
  heading?: string;
  standfirst?: string;
  /** e.g. "CASE Nº 2026-047" */
  caseNumber?: string;
  /** e.g. "Harbor & Finch" */
  client?: string;
  /** e.g. "Opened Jan 12, 2026 · Closed Jun 30, 2026" */
  dates?: string;
  /** "closed" prints the rotated CLOSED stamp; anything else prints the status as-is */
  status?: string;
  /** the verdict: three numbers, each with its source */
  verdict?: VerdictMetric[];
  /** e.g. ["Industry — Freight brokerage", "Size — 42 people, 3 offices"] */
  atAGlance?: string[];
  /** the three acts, filed as exhibits */
  exhibits?: Exhibit[];
  /** the before-and-after evidence table */
  beforeAfter?: BeforeAfterRow[];
  /** the client's own words */
  quote?: string;
  /** e.g. "Dana Whitfield, Operations lead, Harbor & Finch" */
  quoteAttribution?: string;
  /** e.g. "Jun 2026" — when the statement was given */
  quoteDate?: string;
  /** what the file does not prove — one client, one quarter, no control group */
  limits?: string;
  /** e.g. "Open your own case file" */
  ctaLabel?: string;
  /** e.g. "/contact" */
  ctaHref?: string;
  footnote?: string;
  className?: string;
}

const DEFAULT_VERDICT: VerdictMetric[] = [
  {
    value: "14 days → 3 days",
    label: "New-broker onboarding time",
    source: "Measured Jan–Jun 2026, from the client's own support logs",
  },
  {
    value: "41% → 68%",
    label: "New accounts activated in week one",
    source: "Measured Jan–Jun 2026, from the product analytics",
  },
  {
    value: "9.2 → 2.1",
    label: "Support tickets per new account",
    source: "Measured Jan–Jun 2026, from the helpdesk export",
  },
];

const DEFAULT_EXHIBITS: Exhibit[] = [
  {
    id: "EXHIBIT A",
    title: "The situation",
    body: [
      "Harbor & Finch moves freight for forty shippers out of three offices. Every new broker learned the job from whoever sat nearest — which meant every broker learned a slightly different job. Onboarding took fourteen days on a good month, and the first month of every hire's work had to be redone by someone senior.",
      "The cost was not the fourteen days. It was the nine support tickets per new account, and the brokers who quit in month two because the job they were hired for was not the job they were doing.",
    ],
  },
  {
    id: "EXHIBIT B",
    title: "The intervention",
    body: [
      "We rebuilt onboarding as one written path instead of three oral traditions: a single checklist for the first week, a worked example load for every new broker to book end to end, and a named reviewer for the first ten loads. Nothing new was bought. The checklist, the example, and the reviewer were all things the office already had, in three different drawers.",
      "Training moved from shadowing to doing. A new broker books a real load on day two, with the reviewer on the call — the first week is supervised work, not supervised watching.",
    ],
  },
  {
    id: "EXHIBIT C",
    title: "The result",
    body: [
      "Onboarding fell to three days, and the three days are supervised work, not orientation. Activation in week one rose from 41% to 68%, and support tickets per new account fell from 9.2 to 2.1 — the number that matters, because a ticket is a broker stuck.",
      "The three-day figure held for the next two hiring cohorts. We have not measured a third, and the file says so below.",
    ],
  },
];

const DEFAULT_BEFORE_AFTER: BeforeAfterRow[] = [
  {
    metric: "New-broker onboarding time",
    before: "14 days",
    after: "3 days",
    measured: "Jan–Jun 2026 · support logs",
  },
  {
    metric: "New accounts activated in week one",
    before: "41%",
    after: "68%",
    measured: "Jan–Jun 2026 · product analytics",
  },
  {
    metric: "Support tickets per new account",
    before: "9.2",
    after: "2.1",
    measured: "Jan–Jun 2026 · helpdesk export",
  },
];

export function CaseFile({
  kicker = "Case study · the case file",
  heading = "Harbor & Finch cut onboarding from fourteen days to three.",
  standfirst = "The verdict is at the top, because that is what a buyer reads first: three numbers, each with its measurement window and its source. The file underneath is the evidence — the situation, the intervention, and the result, in the client's own words wherever possible. A case study that hides its numbers is a brochure.",
  caseNumber = "CASE Nº 2026-047",
  client = "Harbor & Finch",
  dates = "Opened Jan 12, 2026 · Closed Jun 30, 2026",
  status = "closed",
  verdict = DEFAULT_VERDICT,
  atAGlance = [
    "Industry — Freight brokerage",
    "Size — 42 people, 3 offices",
    "Engagement — Onboarding rebuild",
    "Duration — 24 weeks",
    "Services — Workflow design, training, migration",
  ],
  exhibits = DEFAULT_EXHIBITS,
  beforeAfter = DEFAULT_BEFORE_AFTER,
  quote = "We stopped training people by accident. Now a new broker books a real load on day two, and somebody senior is on the call. That is the whole change.",
  quoteAttribution = "Dana Whitfield, Operations lead, Harbor & Finch",
  quoteDate = "Jun 2026",
  limits = "What this file does not prove: one client, one quarter, no control group. The numbers come from Harbor & Finch's own logs, not from us, and the three-day onboarding has held for two cohorts — not three.",
  ctaLabel = "Open your own case file",
  ctaHref = "/contact",
  footnote = "Sample case file — the client, the numbers, and the quote are placeholders. Wire in a real engagement: print the measurement window and the source on every number, and keep the limits line.",
  className,
}: CaseFileProps) {
  return (
    <section
      aria-label="Case study"
      className={cn(
        "bg-[#f6f1e3] font-serif text-[#221c14] antialiased",
        className,
      )}
    >
      <div className="mx-auto max-w-3xl px-5 py-8">
        <div className="border-b-4 border-double border-[#221c14] pb-5">
          <p className="m-0 flex flex-wrap items-baseline justify-between gap-x-4 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.25em] text-[#8f2d20]">
            <span>{kicker}</span>
            <span>{caseNumber}</span>
          </p>
          <h2 className="mt-2 text-4xl leading-tight font-black">
            {heading}
          </h2>
          <p className="mt-3 max-w-[36rem] text-base leading-relaxed text-[#221c14]/80">
            {standfirst}
          </p>
          <p className="mt-4 flex flex-wrap items-baseline gap-x-4 font-mono text-sm">
            <span className="font-bold">{client}</span>
            <span className="text-[#221c14]/60">{dates}</span>
            <span className="inline-block -rotate-3 border-2 border-[#8f2d20] px-2 py-0.5 font-bold tracking-[0.2em] text-[#8f2d20] uppercase">
              {status}
            </span>
          </p>
        </div>

        <div className="mt-6 border-2 border-[#221c14] bg-[#fbf7ec] p-5 sm:p-6">
          <p className="m-0 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.25em] text-[#8f2d20]">
            The verdict, first
          </p>
          <ul className="mt-4 list-none">
            {verdict.map((metric) => (
              <li
                key={metric.label}
                className="border-t border-dashed border-[#221c14]/25 py-4 first:border-t-0 first:pt-0"
              >
                <p className="m-0 font-serif text-3xl leading-tight font-black break-words">
                  {metric.value}
                </p>
                <p className="mt-1 text-base leading-snug font-bold">
                  {metric.label}
                </p>
                <p className="mt-1 font-mono text-xs leading-relaxed text-[#221c14]/60">
                  {metric.source}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-2 border-t-2 border-[#221c14] pt-4">
            <p className="m-0 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.25em] text-[#8f2d20]">
              The client at a glance
            </p>
            <ul className="mt-2 list-none">
              {atAGlance.map((line) => (
                <li
                  key={line}
                  className="py-0.5 font-mono text-sm leading-relaxed break-words text-[#221c14]/80"
                >
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8">
          <p className="m-0 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.25em] text-[#8f2d20]">
            The file — three exhibits
          </p>
          {exhibits.map((exhibit) => (
            <article
              key={exhibit.id}
              className="mt-4 border-2 border-[#221c14] bg-[#fbf7ec] p-5 sm:p-6"
            >
              <p className="m-0 font-mono text-xs font-bold tracking-[0.2em] text-[#8f2d20]">
                {exhibit.id}
              </p>
              <h3 className="mt-1.5 text-2xl leading-snug font-black">
                {exhibit.title}
              </h3>
              {exhibit.body.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 24)}
                  className="mt-2 max-w-[36rem] text-base leading-relaxed text-[#221c14]/80"
                >
                  {paragraph}
                </p>
              ))}
            </article>
          ))}
        </div>

        <div className="mt-8">
          <p className="m-0 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.25em] text-[#8f2d20]">
            Before and after — the evidence table
          </p>
          <div className="mt-4 overflow-x-auto border-2 border-[#221c14] bg-[#fbf7ec]">
            <table className="w-full min-w-[30rem] border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-[#221c14]">
                  <th className="px-4 py-3 font-mono text-xs font-bold uppercase tracking-[0.15em]">
                    Measure
                  </th>
                  <th className="px-4 py-3 font-mono text-xs font-bold uppercase tracking-[0.15em]">
                    Before
                  </th>
                  <th className="px-4 py-3 font-mono text-xs font-bold uppercase tracking-[0.15em]">
                    After
                  </th>
                  <th className="px-4 py-3 font-mono text-xs font-bold uppercase tracking-[0.15em]">
                    Measured
                  </th>
                </tr>
              </thead>
              <tbody>
                {beforeAfter.map((row) => (
                  <tr
                    key={row.metric}
                    className="border-t border-dashed border-[#221c14]/25"
                  >
                    <th
                      scope="row"
                      className="px-4 py-3 align-top text-base leading-snug font-bold"
                    >
                      {row.metric}
                    </th>
                    <td className="px-4 py-3 align-top font-mono text-sm whitespace-nowrap">
                      {row.before}
                    </td>
                    <td className="px-4 py-3 align-top font-mono text-sm font-bold whitespace-nowrap text-[#8f2d20]">
                      {row.after}
                    </td>
                    <td className="px-4 py-3 align-top font-mono text-xs leading-relaxed text-[#221c14]/60">
                      {row.measured}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <figure className="m-0 mt-8 border-l-4 border-[#8f2d20] pl-5">
          <p className="m-0 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.25em] text-[#8f2d20]">
            Sworn statement — the client's own words
          </p>
          <blockquote className="m-0 mt-2 text-2xl leading-snug font-black">
            “{quote}”
          </blockquote>
          <figcaption className="mt-3 font-mono text-sm leading-relaxed text-[#221c14]/70">
            {quoteAttribution} · {quoteDate}
          </figcaption>
        </figure>

        <p className="mt-8 border-2 border-dashed border-[#221c14]/40 p-4 text-base leading-relaxed text-[#221c14]/80">
          {limits}
        </p>

        <p className="mt-6">
          <a
            href={ctaHref}
            className="inline-block border-2 border-[#221c14] bg-[#221c14] px-5 py-3 font-mono text-sm font-bold tracking-wide text-[#fbf7ec] uppercase"
          >
            {ctaLabel} →
          </a>
        </p>
        <p className="mt-2 font-mono text-xs leading-relaxed text-[#221c14]/60">
          A case file starts with a conversation, not a form.
        </p>

        <p className="mt-4 text-center font-mono text-xs leading-relaxed text-[#221c14]/50">
          {footnote}
        </p>
      </div>
    </section>
  );
}

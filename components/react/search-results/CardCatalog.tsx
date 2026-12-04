import * as React from "react";
import { cn } from "../lib/utils";

/**
 * The Card Catalog — search results staged as a library card catalog.
 * A search is a pull from the drawers: every result is a catalog card
 * with a call number, a title, the drawer it was filed under, and the
 * subject headings it answers to — so the visitor can see why this
 * card came up, not just that it did. The count line prints the real
 * number of cards pulled for the actual query — no "0.03 seconds",
 * no inflated total. A query with no matches says so plainly and
 * prints the query back, with the real drawers to browse instead of
 * a guessed "did you mean". Flat catalog paper/ink/card-red, static.
 * A catalog card is printed, so it stays on paper in both modes,
 * by genre.
 */

export interface CatalogResult {
  /** e.g. "658.15" — the call number, printed on every card */
  callNumber: string;
  /** e.g. "How we write an invoice" — the page the card points at */
  title: string;
  /** e.g. "Guides" — the drawer the card was filed under */
  section: string;
  /** one plain sentence about what the page actually says */
  excerpt: string;
  /** e.g. ["billing", "receipts"] — why this card answers the query */
  subjects: string[];
  /** where the card leads, e.g. "/guides/how-we-write-an-invoice" */
  href: string;
}

export interface CardCatalogProps {
  kicker?: string;
  heading?: string;
  standfirst?: string;
  /** e.g. "invoice" — the query the catalog was pulled for */
  query?: string;
  results?: CatalogResult[];
  footnote?: string;
  className?: string;
}

const DEFAULT_RESULTS: CatalogResult[] = [
  {
    callNumber: "658.15",
    title: "How we write an invoice",
    section: "Guides",
    excerpt:
      "Every line on the check carries its reason in plain English. Credits are their own lines, never silently netted, and the total is the sum of the lines you can see.",
    subjects: ["billing", "receipts", "plain language"],
    href: "/guides/how-we-write-an-invoice",
  },
  {
    callNumber: "658.16",
    title: "Reading your first invoice",
    section: "Guides",
    excerpt:
      "What each line means, in the order it appears on the page — and the one number to check first if the total looks wrong.",
    subjects: ["billing", "first time"],
    href: "/guides/reading-your-first-invoice",
  },
  {
    callNumber: "658.19",
    title: "Refunds, credits, and the lines between them",
    section: "Guides",
    excerpt:
      "A refund returns money. A credit moves it to next month. The invoice says which one it is, in words, on the line itself.",
    subjects: ["billing", "refunds", "credits"],
    href: "/guides/refunds-credits",
  },
  {
    callNumber: "332.02",
    title: "The Check — an invoice that reads like a receipt",
    section: "Components",
    excerpt:
      "The invoice as a restaurant check: line items with plain-English reasons, a rotated PAID stamp, and a tear-off stub with the totals.",
    subjects: ["billing", "invoice", "components"],
    href: "/components/the-check",
  },
  {
    callNumber: "332.04",
    title: "Menu Pricing — prices on a bistro menu",
    section: "Components",
    excerpt:
      "Prices set like a menu, with the featured tier stamped rather than glowing. Every price printed before anyone commits to anything.",
    subjects: ["pricing", "components"],
    href: "/components/menu-pricing",
  },
  {
    callNumber: "004.11",
    title: "Where the numbers live",
    section: "Docs",
    excerpt:
      "The index of every number this site prints — prices, counts, dates — and the page each one comes from, so nothing is a mystery figure.",
    subjects: ["index", "sources"],
    href: "/docs/where-the-numbers-live",
  },
];

function matchesQuery(card: CatalogResult, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (q === "") return true;
  const haystack = [
    card.title,
    card.excerpt,
    card.section,
    card.callNumber,
    card.subjects.join(" "),
  ]
    .join(" ")
    .toLowerCase();
  return q.split(/\s+/).every((token) => haystack.includes(token));
}

export function CardCatalog({
  kicker = "Search · the card catalog",
  heading = "Every answer is a card, filed where it belongs.",
  standfirst = "Type a word and the drawers open: each result is a card with a call number, the drawer it was filed under, and the subject headings it answers to — so you can see why it came up. The count is the real number of cards pulled, for the query you typed. Nothing here is guessed.",
  query = "invoice",
  results = DEFAULT_RESULTS,
  footnote = "Sample catalog — results, call numbers, and subjects are placeholders. Wire them to the real search index; never print a count you did not count.",
  className,
}: CardCatalogProps) {
  const [search, setSearch] = React.useState(query);
  const [drawer, setDrawer] = React.useState("All");

  const sections = React.useMemo(() => {
    const seen: string[] = [];
    for (const card of results) {
      if (!seen.includes(card.section)) seen.push(card.section);
    }
    return seen;
  }, [results]);

  const pulled = results.filter(
    (card) =>
      (drawer === "All" || card.section === drawer) &&
      matchesQuery(card, search),
  );

  const trimmed = search.trim();
  const countLine =
    trimmed === ""
      ? `${results.length} card${results.length === 1 ? "" : "s"} on file — type a word to search the catalog.`
      : `${pulled.length} card${pulled.length === 1 ? "" : "s"} pulled for “${trimmed}”.`;

  return (
    <section
      aria-label="Search results"
      className={cn(
        "bg-[#f6f1e3] font-serif text-[#221c14] antialiased",
        className,
      )}
    >
      <div className="mx-auto max-w-3xl px-5 py-8">
        <div className="border-b-4 border-double border-[#221c14] pb-5">
          <p className="m-0 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.25em] text-[#8f2d20]">
            {kicker}
          </p>
          <h2 className="mt-2 text-4xl leading-tight font-black">
            {heading}
          </h2>
          <p className="mt-3 max-w-[36rem] text-base leading-relaxed text-[#221c14]/80">
            {standfirst}
          </p>
        </div>

        <div className="mt-6 border-2 border-[#221c14] bg-[#fbf7ec] p-5 sm:p-6">
          <label htmlFor="catalog-search" className="block">
            <span className="font-mono text-[0.6875rem] font-bold uppercase tracking-[0.25em] text-[#8f2d20]">
              Search the catalog
            </span>
            <input
              id="catalog-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Try “invoice”, “pricing”, or “refunds”"
              className="mt-2 w-full min-w-0 box-border border-2 border-[#221c14] bg-transparent px-3 py-2.5 font-serif text-lg text-[#221c14] placeholder:text-[#221c14]/40 focus:outline-none"
            />
          </label>

          <div
            className="mt-4 flex flex-wrap gap-2"
            role="group"
            aria-label="Choose a drawer"
          >
            {["All", ...sections].map((section) => {
              const count =
                section === "All"
                  ? results.length
                  : results.filter((c) => c.section === section).length;
              const chosen = drawer === section;
              return (
                <button
                  key={section}
                  type="button"
                  aria-pressed={chosen}
                  onClick={() => setDrawer(section)}
                  className={cn(
                    "min-w-0 cursor-pointer border-2 px-3 py-1.5 font-mono text-sm font-bold",
                    chosen
                      ? "border-[#221c14] bg-[#221c14] text-[#fbf7ec]"
                      : "border-[#221c14]/40 bg-transparent text-[#221c14]",
                  )}
                >
                  {section === "All" ? "All drawers" : `Drawer — ${section}`}{" "}
                  <span className="font-normal opacity-70">({count})</span>
                </button>
              );
            })}
          </div>

          <p
            role="status"
            className="mt-4 font-mono text-sm font-bold text-[#221c14]"
          >
            {countLine}
          </p>

          {pulled.length === 0 ? (
            <div className="mt-4 border-t border-dashed border-[#221c14]/25 pt-4">
              <p className="m-0 text-xl leading-snug font-bold">
                Nothing filed under “{trimmed}”.
              </p>
              <p className="mt-2 text-base leading-relaxed text-[#221c14]/80">
                The catalog holds {results.length} cards across{" "}
                {sections.length} drawers — {sections.join(", ")}. Try a
                shorter word, check the spelling, or open a drawer above
                and browse what is actually there. No guesses offered.
              </p>
            </div>
          ) : (
            <ul className="mt-4 list-none">
              {pulled.map((card) => (
                <li
                  key={card.callNumber}
                  className="border-t border-dashed border-[#221c14]/25 py-4 first:border-t-0 first:pt-0"
                >
                  <p className="m-0 flex flex-wrap items-baseline justify-between gap-x-4 font-mono text-xs font-bold tracking-wide">
                    <span className="text-[#8f2d20]">
                      {card.callNumber}
                    </span>
                    <span className="uppercase tracking-[0.15em] text-[#221c14]/60">
                      Filed under {card.section}
                    </span>
                  </p>
                  <h3 className="mt-1.5 text-2xl leading-snug font-black">
                    <a
                      href={card.href}
                      className="text-[#221c14] underline decoration-[#8f2d20] decoration-2 underline-offset-4"
                    >
                      {card.title}
                    </a>
                  </h3>
                  <p className="mt-1.5 max-w-[36rem] text-base leading-relaxed text-[#221c14]/80">
                    {card.excerpt}
                  </p>
                  <p className="mt-2 font-mono text-xs leading-relaxed text-[#221c14]/60">
                    Subjects: {card.subjects.join(" · ")}
                  </p>
                  <p className="mt-1.5 text-sm">
                    <a
                      href={card.href}
                      className="font-bold text-[#8f2d20] underline underline-offset-2"
                    >
                      Open the card →
                    </a>
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>

        <p className="mt-4 text-center font-mono text-xs leading-relaxed text-[#221c14]/50">
          {footnote}
        </p>
      </div>
    </section>
  );
}

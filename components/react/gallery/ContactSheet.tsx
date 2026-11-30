import * as React from "react";
import { cn } from "../lib/utils";

/**
 * The Contact Sheet — a photo gallery staged as a photographer's
 * film contact sheet. Every frame is numbered, dated, and captioned
 * in plain text below the image — never printed on it — and the
 * exposure (film, ISO, lens, aperture, shutter) rides with the
 * frame the way it does on the sheet. The sheet shows the whole
 * frame, never a crop; there is no auto-playing slideshow, no view
 * count, no "trending" badge. Clicking a frame opens a real dialog
 * (Escape closes it, arrow keys move between frames, focus returns
 * to the frame that opened it). Flat darkroom black/paper/amber,
 * static. A contact sheet is developed in the dark, so it stays
 * dark in both modes, by genre.
 */

export interface ContactFrame {
  /** e.g. "01A" — the frame number on the sheet */
  id: string;
  /** image URL; the demo ships flat SVG stand-ins, wire in real photographs */
  src: string;
  /** one short line: the visual fact, never a paragraph */
  alt: string;
  /** the caption, as real text under the frame: what it is, when, where */
  caption: string;
  /** e.g. "Nov 2, 2026" — the day the frame was shot */
  date: string;
  /** e.g. "HP5+ · ISO 400 · 50mm · f/8 · 1/250" */
  exposure: string;
}

export interface ContactSheetProps {
  kicker?: string;
  heading?: string;
  standfirst?: string;
  /** e.g. "Roll Nº 12" */
  rollName?: string;
  /** e.g. "HP5+ / Tri-X / Portra 400" */
  film?: string;
  /** e.g. "Developed Nov 2026" */
  developed?: string;
  frames?: ContactFrame[];
  footnote?: string;
  className?: string;
}

const svg = (body: string) =>
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">${body}</svg>`,
  );

const DEFAULT_FRAMES: ContactFrame[] = [
  {
    id: "01A",
    src: svg(
      `<rect width="600" height="400" fill="#2b2620"/><circle cx="300" cy="150" r="70" fill="#d9a441"/><rect y="240" width="600" height="160" fill="#17150f"/><path d="M0 280 L150 200 L300 280 L450 210 L600 280 L600 400 L0 400 Z" fill="#0f0d0a"/>`,
    ),
    alt: "Sunrise over a dark hill ridge",
    caption:
      "First light on the ridge, on the walk to the station — the sun was up three minutes and already gone behind the cloud.",
    date: "Nov 2, 2026",
    exposure: "HP5+ · ISO 400 · 50mm · f/8 · 1/250",
  },
  {
    id: "02A",
    src: svg(
      `<rect width="600" height="400" fill="#3a3a34"/><rect x="40" y="80" width="150" height="320" fill="#17150f"/><rect x="230" y="40" width="150" height="360" fill="#232019"/><rect x="420" y="120" width="140" height="280" fill="#17150f"/><g fill="#d9a441"><rect x="70" y="110" width="30" height="40"/><rect x="120" y="110" width="30" height="40"/><rect x="70" y="180" width="30" height="40"/><rect x="260" y="80" width="30" height="40"/><rect x="310" y="80" width="30" height="40"/><rect x="260" y="150" width="30" height="40"/><rect x="450" y="150" width="30" height="40"/></g><rect y="360" width="600" height="40" fill="#0f0d0a"/>`,
    ),
    alt: "Three dark buildings with lit windows above a wet street",
    caption:
      "Main and 5th after the rain. The awning drips for an hour after the sky clears.",
    date: "Nov 4, 2026",
    exposure: "Tri-X · ISO 400 · 35mm · f/5.6 · 1/125",
  },
  {
    id: "03A",
    src: svg(
      `<rect width="600" height="400" fill="#e8ddc4"/><rect x="60" y="60" width="200" height="280" fill="#d9a441" opacity="0.35"/><circle cx="320" cy="170" r="80" fill="#2b2620"/><path d="M180 400 C200 280 240 250 320 250 C400 250 440 280 460 400 Z" fill="#2b2620"/><rect x="60" y="60" width="200" height="280" fill="none" stroke="#17150f" stroke-width="8"/>`,
    ),
    alt: "A person's silhouette beside a bright window",
    caption:
      "Mara by the kitchen window, late afternoon. She held still for exactly one frame.",
    date: "Nov 7, 2026",
    exposure: "Portra 400 · ISO 400 · 85mm · f/2 · 1/250",
  },
  {
    id: "04A",
    src: svg(
      `<rect width="600" height="400" fill="#6b5b45"/><rect y="300" width="600" height="100" fill="#3a2f22"/><ellipse cx="300" cy="300" rx="180" ry="18" fill="#2b2620"/><path d="M270 180 h60 l-8 110 a10 10 0 0 1 -10 10 h-24 a10 10 0 0 1 -10 -10 Z" fill="#17150f"/><circle cx="180" cy="290" r="26" fill="#d9a441"/><circle cx="420" cy="290" r="26" fill="#c96f2e"/><circle cx="230" cy="295" r="20" fill="#d9a441"/>`,
    ),
    alt: "A dark vase and three oranges on a wooden table",
    caption:
      "The vase, the oranges, the key bowl. Nothing arranged — this is where they live.",
    date: "Nov 9, 2026",
    exposure: "Ektar 100 · ISO 100 · 50mm · f/4 · 1/60",
  },
  {
    id: "05A",
    src: svg(
      `<rect width="600" height="400" fill="#46523c"/><path d="M0 400 C150 300 250 320 300 220 C340 140 420 120 600 60 L600 400 Z" fill="#5b7a8c"/><path d="M0 400 C150 300 250 320 300 220 C340 140 420 120 600 60" fill="none" stroke="#e8ddc4" stroke-width="4"/><path d="M0 120 L120 60 L260 130 L380 70 L520 140 L600 90 L600 0 L0 0 Z" fill="#2b2620" opacity="0.55"/>`,
    ),
    alt: "A river bending through dark fields under a low sky",
    caption:
      "The river turns at the old mill, seen from the footbridge. November water, low and clear.",
    date: "Nov 12, 2026",
    exposure: "HP5+ · ISO 400 · 28mm · f/11 · 1/125",
  },
  {
    id: "06A",
    src: svg(
      `<rect width="600" height="400" fill="#0f0d0a"/><rect x="200" y="70" width="200" height="260" fill="#17150f"/><rect x="230" y="100" width="140" height="200" fill="#d9a441"/><rect x="230" y="100" width="140" height="200" fill="none" stroke="#2b2620" stroke-width="6"/><line x1="300" y1="100" x2="300" y2="300" stroke="#2b2620" stroke-width="6"/><circle cx="320" cy="240" r="26" fill="#17150f"/><path d="M294 240 a26 26 0 0 1 52 0 l-52 0 Z" fill="#17150f"/>`,
    ),
    alt: "One lit window in a dark house at night",
    caption:
      "The house across the lane, 9 PM. One lamp, one reader, no curtain drawn.",
    date: "Nov 15, 2026",
    exposure: "Tri-X · ISO 400 · 50mm · f/2.8 · 1/30",
  },
];

export function ContactSheet({
  kicker = "Gallery · six frames, every one numbered",
  heading = "The roll, as it came back from the darkroom.",
  standfirst = "A contact sheet shows the whole roll at once — every frame, in order, with the exposure written under it. Nothing is cropped to fit the grid, nothing auto-plays, and the caption is printed under the photograph, not on it. Click a frame to see it large.",
  rollName = "Roll Nº 12",
  film = "HP5+ / Tri-X / Portra 400 / Ektar 100",
  developed = "Developed Nov 2026",
  frames = DEFAULT_FRAMES,
  footnote = "Sample contact sheet — the six photographs are flat stand-ins. Wire in the real roll: each frame takes a src, a one-line alt, a caption, a date, and its exposure.",
  className,
}: ContactSheetProps) {
  const [selected, setSelected] = React.useState<number | null>(null);
  const lastFrameRef = React.useRef<HTMLButtonElement | null>(null);

  const openFrame = (index: number, el: HTMLButtonElement) => {
    lastFrameRef.current = el;
    setSelected(index);
  };
  const closeViewer = () => {
    setSelected(null);
    lastFrameRef.current?.focus();
  };

  React.useEffect(() => {
    if (selected === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeViewer();
      if (e.key === "ArrowRight")
        setSelected((s) => (s === null ? s : (s + 1) % frames.length));
      if (e.key === "ArrowLeft")
        setSelected(
          (s) => (s === null ? s : (s - 1 + frames.length) % frames.length),
        );
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected, frames.length]);

  const current = selected === null ? null : frames[selected];

  return (
    <section
      aria-label="Photo gallery"
      className={cn(
        "bg-[#17150f] font-serif text-[#f2ead8] antialiased",
        className,
      )}
    >
      <div className="mx-auto max-w-4xl px-5 py-8">
        <div className="border-b-4 border-double border-[#f2ead8]/60 pb-5">
          <p className="m-0 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.25em] text-[#d9a441]">
            {kicker}
          </p>
          <h2 className="mt-2 text-4xl leading-tight font-black">
            {heading}
          </h2>
          <p className="mt-3 max-w-[36rem] text-base leading-relaxed text-[#f2ead8]/80">
            {standfirst}
          </p>
          <p className="mt-4 font-mono text-sm">
            <span className="font-bold">{rollName}</span>
            <span className="mx-2 text-[#f2ead8]/40">·</span>
            <span>{film}</span>
            <span className="mx-2 text-[#f2ead8]/40">·</span>
            <span>
              {frames.length} frames · {developed}
            </span>
          </p>
        </div>

        <div
          aria-hidden="true"
          className="mt-6 flex justify-between gap-1.5 border-y-2 border-[#f2ead8]/25 py-1.5"
        >
          {Array.from({ length: 24 }).map((_, i) => (
            <span
              key={i}
              className="h-2.5 w-3 shrink-0 rounded-[2px] bg-[#f2ead8]/25"
            />
          ))}
        </div>

        <ul className="mt-6 grid list-none grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {frames.map((frame, i) => (
            <li key={frame.id} className="min-w-0">
              <figure className="m-0">
                <button
                  type="button"
                  onClick={(e) => openFrame(i, e.currentTarget)}
                  aria-label={`Open frame ${frame.id}: ${frame.alt}`}
                  className="block w-full cursor-pointer border border-[#f2ead8]/30 bg-[#0f0d0a] p-2 text-left transition-colors hover:border-[#d9a441] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d9a441]"
                >
                  <img
                    src={frame.src}
                    alt=""
                    className="block aspect-[3/2] w-full object-contain"
                  />
                  <span className="mt-2 flex items-baseline justify-between gap-2 font-mono text-xs">
                    <span className="font-bold tracking-[0.2em] text-[#d9a441]">
                      {frame.id}
                    </span>
                    <span className="text-[#f2ead8]/60">{frame.date}</span>
                  </span>
                </button>
                <figcaption className="mt-2 min-w-0">
                  <span className="block text-base leading-snug font-bold break-words">
                    {frame.caption}
                  </span>
                  <span className="mt-1 block font-mono text-xs break-words text-[#f2ead8]/60">
                    {frame.exposure}
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <div
          aria-hidden="true"
          className="mt-6 flex justify-between gap-1.5 border-y-2 border-[#f2ead8]/25 py-1.5"
        >
          {Array.from({ length: 24 }).map((_, i) => (
            <span
              key={i}
              className="h-2.5 w-3 shrink-0 rounded-[2px] bg-[#f2ead8]/25"
            />
          ))}
        </div>

        <p className="mt-4 text-center font-mono text-xs leading-relaxed text-[#f2ead8]/50">
          {footnote}
        </p>
      </div>

      {current !== null && selected !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Frame ${current.id}: ${current.alt}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={closeViewer}
        >
          <div
            className="w-full max-w-2xl border border-[#f2ead8]/30 bg-[#17150f] p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={current.src}
              alt={current.alt}
              className="block aspect-[3/2] w-full object-contain"
            />
            <p className="mt-3 flex flex-wrap items-baseline justify-between gap-x-3 font-mono text-xs">
              <span className="font-bold tracking-[0.2em] text-[#d9a441]">
                Frame {current.id}
              </span>
              <span className="text-[#f2ead8]/60">
                {selected + 1} of {frames.length}
              </span>
            </p>
            <p className="mt-1 text-base leading-snug font-bold">
              {current.caption}
            </p>
            <p className="mt-1 font-mono text-xs text-[#f2ead8]/60">
              {current.date} · {current.exposure}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() =>
                  setSelected((selected - 1 + frames.length) % frames.length)
                }
                className="cursor-pointer border border-[#f2ead8]/40 px-3 py-1.5 font-mono text-xs font-bold tracking-wide uppercase hover:border-[#d9a441] hover:text-[#d9a441]"
              >
                ← Previous frame
              </button>
              <button
                type="button"
                onClick={() => setSelected((selected + 1) % frames.length)}
                className="cursor-pointer border border-[#f2ead8]/40 px-3 py-1.5 font-mono text-xs font-bold tracking-wide uppercase hover:border-[#d9a441] hover:text-[#d9a441]"
              >
                Next frame →
              </button>
              <button
                type="button"
                onClick={closeViewer}
                className="ml-auto cursor-pointer border border-[#d9a441] bg-[#d9a441] px-3 py-1.5 font-mono text-xs font-bold tracking-wide text-[#17150f] uppercase"
              >
                Close (Esc)
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

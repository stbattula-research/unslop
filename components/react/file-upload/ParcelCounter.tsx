import * as React from "react";
import { cn } from "../lib/utils";

/**
 * The Parcel Counter — a file upload staged as a post-office
 * counter. The rules are printed on the counter before you hand
 * anything over: what is accepted, how heavy a parcel may be,
 * and how many the counter takes. Every file is weighed in the
 * open and gets its own line in the manifest — accepted parcels
 * are stamped, refused parcels stay on the counter with the
 * reason written next to them, and one refusal never sends the
 * whole batch home. Nothing uploads behind your back: files are
 * handed over only when you press the button, through onHandOver.
 * Flat kraft paper, ink, and counter red. Static, except the
 * weighing itself.
 */

export interface Parcel {
  id: string;
  name: string;
  /** size in megabytes, as weighed at the counter */
  sizeMb: number;
  status: "accepted" | "refused";
  /** why a parcel was refused — required reading, never a code */
  reason?: string;
}

export interface ParcelCounterProps {
  kicker?: string;
  heading?: string;
  standfirst?: string;
  /** accepted extensions, without dots, e.g. ["pdf", "png", "jpg"] */
  acceptedTypes?: string[];
  /** heaviest single parcel, in megabytes */
  maxSizeMb?: number;
  /** most parcels the counter takes at once */
  maxFiles?: number;
  initialParcels?: Parcel[];
  /** called with the accepted files when the hand-over button is pressed */
  onHandOver?: (files: File[]) => void;
  footnote?: string;
  className?: string;
}

const DEFAULT_PARCELS: Parcel[] = [
  { id: "contract", name: "signed-contract.pdf", sizeMb: 2.4, status: "accepted" },
  { id: "photo", name: "site-photo.jpg", sizeMb: 8.1, status: "accepted" },
  {
    id: "archive",
    name: "full-archive.zip",
    sizeMb: 41.6,
    status: "refused",
    reason: "Heavier than the 25 MB limit — split it, or send a link instead.",
  },
  {
    id: "installer",
    name: "setup.exe",
    sizeMb: 12.0,
    status: "refused",
    reason: "Not a kind this counter takes. PDF, PNG, or JPG only.",
  },
];

function formatSize(mb: number): string {
  return mb < 0.1 ? `${Math.max(1, Math.round(mb * 1024))} KB` : `${mb.toFixed(1)} MB`;
}

export function ParcelCounter({
  kicker = "File upload · the parcel counter",
  heading = "Hand it over the counter.",
  standfirst = "The rules are printed before you queue, not discovered after. Every file is weighed in front of you, refused parcels say why, and nothing leaves the counter until you say so.",
  acceptedTypes = ["pdf", "png", "jpg"],
  maxSizeMb = 25,
  maxFiles = 10,
  initialParcels = DEFAULT_PARCELS,
  onHandOver,
  footnote = "Demo counter: the parcels above are samples and nothing is uploaded. Wire onHandOver to your storage and the accepted files are handed over exactly as listed.",
  className,
}: ParcelCounterProps) {
  const [parcels, setParcels] = React.useState<Parcel[]>(initialParcels);
  const [dragging, setDragging] = React.useState(false);
  const [handedOver, setHandedOver] = React.useState(false);
  const filesRef = React.useRef<Map<string, File>>(new Map());
  const inputRef = React.useRef<HTMLInputElement>(null);

  const accepted = parcels.filter((p) => p.status === "accepted");
  const refused = parcels.filter((p) => p.status === "refused");
  const typesLabel = acceptedTypes.map((t) => t.toUpperCase()).join(", ");

  function weigh(incoming: File[]) {
    setHandedOver(false);
    setParcels((current) => {
      const next = [...current];
      for (const file of incoming) {
        const sizeMb = file.size / (1024 * 1024);
        const ext = (file.name.split(".").pop() ?? "").toLowerCase();
        const id = `${file.name}-${file.size}-${next.length}`;
        let parcel: Parcel;
        if (next.filter((p) => p.status === "accepted").length >= maxFiles) {
          parcel = {
            id,
            name: file.name,
            sizeMb,
            status: "refused",
            reason: `The counter takes ${maxFiles} parcels at a time — hand these over first.`,
          };
        } else if (!acceptedTypes.includes(ext)) {
          parcel = {
            id,
            name: file.name,
            sizeMb,
            status: "refused",
            reason: `Not a kind this counter takes. ${typesLabel} only.`,
          };
        } else if (sizeMb > maxSizeMb) {
          parcel = {
            id,
            name: file.name,
            sizeMb,
            status: "refused",
            reason: `Heavier than the ${maxSizeMb} MB limit — split it, or send a link instead.`,
          };
        } else {
          parcel = { id, name: file.name, sizeMb, status: "accepted" };
          filesRef.current.set(id, file);
        }
        next.push(parcel);
      }
      return next;
    });
  }

  function remove(id: string) {
    filesRef.current.delete(id);
    setHandedOver(false);
    setParcels((current) => current.filter((p) => p.id !== id));
  }

  function handOver() {
    const files = accepted
      .map((p) => filesRef.current.get(p.id))
      .filter((f): f is File => Boolean(f));
    onHandOver?.(files);
    setHandedOver(true);
  }

  return (
    <section
      aria-label="File upload"
      className={cn(
        "bg-[#f3ead8] text-[#211a12] dark:bg-[#1d1710] dark:text-[#f0e6d2]",
        className,
      )}
    >
      <div className="mx-auto max-w-3xl px-5 py-12 sm:px-8">
        <p className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-current pb-3 font-mono text-[11px] uppercase tracking-[0.18em]">
          <span>{kicker}</span>
          <span aria-live="polite">
            {accepted.length} accepted · {refused.length} refused
          </span>
        </p>
        <h2 className="mt-6 font-serif text-4xl leading-tight sm:text-5xl">{heading}</h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed opacity-80">{standfirst}</p>

        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            weigh(Array.from(e.dataTransfer.files));
          }}
          className={cn(
            "mt-8 border-2 border-dashed p-6 text-center transition-colors",
            dragging
              ? "border-[#b3352b] bg-[#b3352b]/10"
              : "border-[#211a12]/50 dark:border-[#f0e6d2]/50",
          )}
        >
          <p className="font-serif text-2xl">
            {dragging ? "Set them down — the counter is clear." : "Place parcels here"}
          </p>
          <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] opacity-75">
            {typesLabel} · up to {maxSizeMb} MB each · {maxFiles} at a time
          </p>
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="mt-5 border-2 border-current px-5 py-2 font-mono text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#211a12] hover:text-[#f3ead8] dark:hover:bg-[#f0e6d2] dark:hover:text-[#1d1710]"
          >
            Browse files
          </button>
          <input
            ref={inputRef}
            type="file"
            multiple
            accept={acceptedTypes.map((t) => `.${t}`).join(",")}
            className="sr-only"
            aria-label="Choose files to weigh at the counter"
            onChange={(e) => {
              weigh(Array.from(e.target.files ?? []));
              e.target.value = "";
            }}
          />
          <p className="mt-3 text-sm opacity-70">
            Dragging is the shortcut, never the only way in.
          </p>
        </div>

        <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.18em] opacity-75">
          The manifest — every parcel, weighed in the open
        </p>
        {parcels.length === 0 ? (
          <p className="mt-3 border-t border-current/30 pt-4 text-sm opacity-75">
            The counter is empty. Nothing has been accepted, refused, or quietly
            dropped — there is simply nothing here yet.
          </p>
        ) : (
          <ul className="mt-3 divide-y divide-current/20 border-y border-current/30">
            {parcels.map((parcel, i) => (
              <li key={parcel.id} className="flex flex-wrap items-baseline gap-x-4 gap-y-1 py-3">
                <span className="w-12 shrink-0 font-mono text-xs opacity-60">
                  PC-{String(i + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0 flex-1 break-words">
                  <span className="font-medium">{parcel.name}</span>{" "}
                  <span
                    className={cn(
                      "ml-1 inline-block -rotate-2 border px-1.5 py-px font-mono text-[10px] font-bold uppercase tracking-[0.14em]",
                      parcel.status === "accepted"
                        ? "border-current"
                        : "border-[#b3352b] text-[#b3352b] dark:text-[#e0705f]",
                    )}
                  >
                    {parcel.status === "accepted" ? "Accepted" : "Refused"}
                  </span>
                  {parcel.reason ? (
                    <span className="mt-1 block text-sm text-[#b3352b] dark:text-[#e0705f]">
                      {parcel.reason}
                    </span>
                  ) : null}
                </span>
                <span className="font-mono text-sm tabular-nums">
                  {formatSize(parcel.sizeMb)}
                </span>
                <button
                  type="button"
                  onClick={() => remove(parcel.id)}
                  aria-label={`Take ${parcel.name} off the counter`}
                  className="font-mono text-xs uppercase tracking-[0.12em] underline underline-offset-4 opacity-70 hover:opacity-100"
                >
                  Take back
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <button
            type="button"
            disabled={accepted.length === 0}
            onClick={handOver}
            className="bg-[#b3352b] px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#fdf6e9] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Hand over {accepted.length}{" "}
            {accepted.length === 1 ? "parcel" : "parcels"}
          </button>
          <p className="text-sm opacity-75" aria-live="polite">
            {handedOver
              ? "Handed over. The manifest above is the receipt — it stays until you clear the counter."
              : refused.length > 0
                ? "Refused parcels stay on the counter. They are never sent, and they never block the rest."
                : "Nothing is sent until you press the button."}
          </p>
        </div>

        <p className="mt-8 border-t border-current/30 pt-4 text-sm opacity-70">{footnote}</p>
      </div>
    </section>
  );
}

import * as React from "react";
import { cn } from "../lib/utils";

/**
 * The Manifest — a data table staged as a shipping manifest.
 * A table is a list of things that must add up, so this one
 * behaves like the document that has always done that job:
 * every row carries a reference number, the count at the top
 * is the real number of rows on the page (and says when a
 * filter is hiding some), totals are computed from the rows
 * you can actually see, and the export button exports those
 * visible rows — not a different, larger set. Sorting is a
 * click on the column head, stated in the head itself.
 * Selecting rows shows what they add up to before you act
 * on them. Flat manifest green-grey, ink, one stamp red.
 * Static, except the working.
 */

export interface ManifestColumn {
  key: string;
  label: string;
  /** right-align and total this column in the footer */
  numeric?: boolean;
  /** how a numeric cell prints, e.g. (n) => `$${n.toLocaleString()}` */
  format?: (value: number) => string;
}

export interface ManifestRow {
  id: string;
  /** printed in the reference column, e.g. "MF-1042" */
  ref: string;
  cells: Record<string, string | number>;
  status?: string;
}

export interface ManifestProps {
  kicker?: string;
  heading?: string;
  standfirst?: string;
  columns?: ManifestColumn[];
  rows?: ManifestRow[];
  /** name for one row in counts, e.g. "consignment" */
  rowNoun?: string;
  onExport?: (visibleRows: ManifestRow[]) => void;
  footnote?: string;
  className?: string;
}

const DEFAULT_COLUMNS: ManifestColumn[] = [
  { key: "consignee", label: "Consignee" },
  { key: "destination", label: "Destination" },
  { key: "weightKg", label: "Weight", numeric: true, format: (n) => `${n.toLocaleString()} kg` },
  { key: "value", label: "Declared value", numeric: true, format: (n) => `$${n.toLocaleString()}` },
];

const DEFAULT_ROWS: ManifestRow[] = [
  { id: "1", ref: "MF-1042", status: "Loaded", cells: { consignee: "Hartley & Sons", destination: "Fort Worth", weightKg: 412, value: 18400 } },
  { id: "2", ref: "MF-1043", status: "Loaded", cells: { consignee: "Blue Mesa Foods", destination: "Amarillo", weightKg: 268, value: 9250 } },
  { id: "3", ref: "MF-1044", status: "Held", cells: { consignee: "K. Osei", destination: "Tulsa", weightKg: 96, value: 3120 } },
  { id: "4", ref: "MF-1045", status: "Loaded", cells: { consignee: "Prairie Print Co.", destination: "Wichita", weightKg: 530, value: 21775 } },
  { id: "5", ref: "MF-1046", status: "Delivered", cells: { consignee: "M. Alvarez", destination: "Dallas", weightKg: 74, value: 1980 } },
  { id: "6", ref: "MF-1047", status: "Loaded", cells: { consignee: "North Loop Books", destination: "Austin", weightKg: 189, value: 6640 } },
  { id: "7", ref: "MF-1048", status: "Held", cells: { consignee: "Fenwick Labs", destination: "Houston", weightKg: 341, value: 26900 } },
  { id: "8", ref: "MF-1049", status: "Delivered", cells: { consignee: "J. Park", destination: "Dallas", weightKg: 58, value: 1245 } },
];

function cellText(row: ManifestRow, column: ManifestColumn): string {
  const value = row.cells[column.key];
  if (value === undefined) return "—";
  if (typeof value === "number" && column.format) return column.format(value);
  return String(value);
}

export function Manifest({
  kicker = "Records · a shipping manifest",
  heading = "Everything on the truck, in writing.",
  standfirst = "One line per consignment, a reference number on every line, and totals that add up from the rows in front of you. Filter it, sort it, tick a few lines — the numbers at the bottom follow what you can see.",
  columns = DEFAULT_COLUMNS,
  rows = DEFAULT_ROWS,
  rowNoun = "consignment",
  onExport,
  footnote = "Sample manifest. Wire onExport to your own download, or leave it and the button writes a CSV of the visible rows.",
  className,
}: ManifestProps) {
  const [query, setQuery] = React.useState("");
  const [sortKey, setSortKey] = React.useState<string | null>(null);
  const [sortAsc, setSortAsc] = React.useState(true);
  const [selected, setSelected] = React.useState<ReadonlySet<string>>(new Set());

  const visible = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = q
      ? rows.filter((row) =>
          [row.ref, row.status ?? "", ...columns.map((c) => cellText(row, c))]
            .join(" ")
            .toLowerCase()
            .includes(q),
        )
      : [...rows];
    if (sortKey) {
      filtered.sort((a, b) => {
        const av = a.cells[sortKey];
        const bv = b.cells[sortKey];
        const cmp =
          typeof av === "number" && typeof bv === "number"
            ? av - bv
            : String(av ?? "").localeCompare(String(bv ?? ""));
        return sortAsc ? cmp : -cmp;
      });
    }
    return filtered;
  }, [rows, columns, query, sortKey, sortAsc]);

  const numericColumns = columns.filter((c) => c.numeric);
  const total = (list: ManifestRow[], key: string) =>
    list.reduce((sum, row) => sum + (typeof row.cells[key] === "number" ? (row.cells[key] as number) : 0), 0);
  const selectedRows = rows.filter((row) => selected.has(row.id));

  function toggleSort(key: string) {
    if (sortKey === key) setSortAsc((asc) => !asc);
    else {
      setSortKey(key);
      setSortAsc(true);
    }
  }

  function toggleRow(id: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function exportVisible() {
    if (onExport) {
      onExport(visible);
      return;
    }
    const escape = (value: string) => `"${value.replace(/"/g, '""')}"`;
    const header = ["Ref", ...columns.map((c) => c.label), "Status"].map(escape).join(",");
    const lines = visible.map((row) =>
      [row.ref, ...columns.map((c) => cellText(row, c)), row.status ?? ""].map(escape).join(","),
    );
    const blob = new Blob([[header, ...lines].join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "manifest.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  const filtering = query.trim() !== "";

  return (
    <section
      aria-label="Data table"
      className={cn("bg-[#edf0e4] text-[#1e2a22] dark:bg-[#161c17] dark:text-[#e6ead9]", className)}
    >
      <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8">
        <p className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-current pb-3 font-mono text-[11px] uppercase tracking-[0.18em]">
          <span>{kicker}</span>
          <span className="-rotate-2 border border-[#a33327] px-1.5 py-px font-bold text-[#a33327] dark:border-[#e0785f] dark:text-[#e0785f]">
            Checked twice
          </span>
        </p>
        <h2 className="mt-6 font-serif text-4xl font-semibold leading-tight sm:text-5xl">{heading}</h2>
        <p className="mt-4 max-w-xl leading-relaxed opacity-80">{standfirst}</p>

        <div className="mt-8 flex flex-wrap items-end justify-between gap-3">
          <div className="min-w-0">
            <label htmlFor="manifest-filter" className="font-mono text-[11px] uppercase tracking-[0.18em] opacity-70">
              Find a line
            </label>
            <input
              id="manifest-filter"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Name, place, reference…"
              className="mt-1 block w-64 max-w-full border border-current bg-transparent px-3 py-2 outline-none placeholder:opacity-50 focus:ring-2 focus:ring-current"
            />
          </div>
          <button
            type="button"
            onClick={exportVisible}
            className="border-2 border-current px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] hover:bg-[#1e2a22] hover:text-[#edf0e4] dark:hover:bg-[#e6ead9] dark:hover:text-[#161c17]"
          >
            Export these {visible.length} rows (CSV)
          </button>
        </div>

        <p aria-live="polite" className="mt-4 font-mono text-xs uppercase tracking-[0.14em] opacity-75">
          Showing {visible.length} of {rows.length} {rowNoun}s
          {filtering ? ` — filtered by “${query.trim()}”` : ""}
          {selectedRows.length > 0
            ? ` · ${selectedRows.length} ticked${numericColumns
                .map((c) => `, ${c.format ? c.format(total(selectedRows, c.key)) : total(selectedRows, c.key)} ${c.label.toLowerCase()}`)
                .join("")}`
            : ""}
        </p>

        <div className="mt-3 overflow-x-auto border-2 border-current">
          <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b-2 border-current font-mono text-[11px] uppercase tracking-[0.14em]">
                <th scope="col" className="px-3 py-2.5">
                  <span className="sr-only">Select</span>
                </th>
                <th scope="col" className="px-3 py-2.5">Ref</th>
                {columns.map((column) => (
                  <th
                    key={column.key}
                    scope="col"
                    aria-sort={sortKey === column.key ? (sortAsc ? "ascending" : "descending") : undefined}
                    className={cn("px-3 py-2.5", column.numeric && "text-right")}
                  >
                    <button
                      type="button"
                      onClick={() => toggleSort(column.key)}
                      className="font-mono text-[11px] uppercase tracking-[0.14em] underline-offset-4 hover:underline"
                    >
                      {column.label}
                      {sortKey === column.key ? (sortAsc ? " ↑" : " ↓") : " ↕"}
                    </button>
                  </th>
                ))}
                <th scope="col" className="px-3 py-2.5">Status</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((row) => (
                <tr key={row.id} className="border-b border-current/25 last:border-b-0">
                  <td className="px-3 py-2.5">
                    <input
                      type="checkbox"
                      checked={selected.has(row.id)}
                      onChange={() => toggleRow(row.id)}
                      aria-label={`Select ${row.ref}`}
                      className="h-4 w-4 accent-[#1e2a22] dark:accent-[#e6ead9]"
                    />
                  </td>
                  <td className="whitespace-nowrap px-3 py-2.5 font-mono text-xs">{row.ref}</td>
                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className={cn("px-3 py-2.5", column.numeric && "text-right font-mono tabular-nums")}
                    >
                      {cellText(row, column)}
                    </td>
                  ))}
                  <td className="px-3 py-2.5">
                    {row.status ? (
                      <span
                        className={cn(
                          "inline-block -rotate-1 border px-1.5 py-px font-mono text-[10px] font-bold uppercase tracking-[0.12em]",
                          row.status === "Held"
                            ? "border-[#a33327] text-[#a33327] dark:border-[#e0785f] dark:text-[#e0785f]"
                            : "border-current opacity-80",
                        )}
                      >
                        {row.status}
                      </span>
                    ) : (
                      "—"
                    )}
                  </td>
                </tr>
              ))}
              {visible.length === 0 && (
                <tr>
                  <td colSpan={columns.length + 3} className="px-3 py-8 text-center leading-relaxed opacity-80">
                    No {rowNoun} matches “{query.trim()}”. Nothing is hidden — clear the filter and all{" "}
                    {rows.length} lines come back.
                  </td>
                </tr>
              )}
            </tbody>
            {visible.length > 0 && (
              <tfoot>
                <tr className="border-t-2 border-current font-mono text-xs uppercase tracking-[0.1em]">
                  <td className="px-3 py-2.5" />
                  <td className="px-3 py-2.5">Total shown</td>
                  {columns.map((column) => (
                    <td key={column.key} className={cn("px-3 py-2.5", column.numeric && "text-right tabular-nums")}>
                      {column.numeric
                        ? column.format
                          ? column.format(total(visible, column.key))
                          : total(visible, column.key).toLocaleString()
                        : ""}
                    </td>
                  ))}
                  <td className="px-3 py-2.5" />
                </tr>
              </tfoot>
            )}
          </table>
        </div>

        <p className="mt-6 text-sm leading-relaxed opacity-70">{footnote}</p>
      </div>
    </section>
  );
}

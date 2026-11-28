type Line =
  | { n: number; text: string; kind?: "h1" | "h2" | "body" | "muted" }
  | { n: number; text: string; kind: "marked"; note: string; noteNum: number }
  | {
      n: number;
      text: string;
      kind: "edit";
      replacement: string;
      noteNum: number;
    };

const LINES: Line[] = [
  { n: 1, text: "# Plan: rate limiter for /api/upload", kind: "h1" },
  { n: 2, text: "", kind: "body" },
  { n: 3, text: "## Approach", kind: "h2" },
  {
    n: 4,
    text: "- Store counters in a global HashMap",
    kind: "marked",
    note: "Needs eviction, this grows forever.",
    noteNum: 1,
  },
  { n: 5, text: "- Reject with 429 after 100 req/min", kind: "body" },
  {
    n: 6,
    text: "- Retry failed uploads 10 times",
    kind: "edit",
    replacement: "- Retry failed uploads 3 times with backoff",
    noteNum: 2,
  },
  { n: 7, text: "", kind: "body" },
  { n: 8, text: "## Rollout", kind: "h2" },
  { n: 9, text: "- Ship behind a feature flag", kind: "muted" },
];

const LINE_TEXT: Record<string, string> = {
  h1: "font-semibold text-primary",
  h2: "font-semibold text-foreground",
  body: "text-foreground/90",
  muted: "text-muted-foreground",
};

export function TerminalMockup() {
  return (
    <figure
      className="overflow-hidden rounded-lg bg-terminal shadow-terminal"
      aria-label="agentgloss terminal UI reviewing a Markdown plan with a comment and a suggested edit"
    >
      <div className="flex items-center gap-3 border-b border-border px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/40" />
          <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/40" />
          <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/40" />
        </div>
        <span className="truncate font-mono text-xs text-muted-foreground">
          agloss review docs/plan.md
        </span>
      </div>
      <div className="overflow-x-auto px-2 py-3 font-mono text-[12.5px] leading-6 sm:text-[13px]">
        {LINES.map((line, i) => (
          <div
            key={line.n}
            className="animate-type-line"
            style={{ animationDelay: `${300 + i * 70}ms` }}
          >
            <div
              className={`flex whitespace-pre ${
                line.kind === "marked" || line.kind === "edit"
                  ? "gutter-mark bg-accent/10"
                  : ""
              }`}
            >
              <span className="w-8 shrink-0 select-none pr-3 text-right text-muted-foreground/60">
                {line.n}
              </span>
              {line.kind === "edit" ? (
                <span className="text-destructive line-through decoration-destructive/70">
                  {line.text}
                </span>
              ) : (
                <span
                  className={
                    line.kind === "marked"
                      ? "text-foreground"
                      : LINE_TEXT[line.kind ?? "body"]
                  }
                >
                  {line.text}
                </span>
              )}
            </div>
            {line.kind === "marked" && (
              <div className="ml-8 flex gap-2 whitespace-pre py-0.5 text-accent">
                <span>[{line.noteNum}] comment:</span>
                <span className="text-foreground/80">{line.note}</span>
              </div>
            )}
            {line.kind === "edit" && (
              <div className="ml-8 flex gap-2 whitespace-pre py-0.5">
                <span className="text-accent">[{line.noteNum}] edit:</span>
                <span className="text-success">{line.replacement}</span>
              </div>
            )}
          </div>
        ))}
      </div>
      <figcaption className="flex items-center justify-between gap-3 border-t border-border bg-card px-3 py-1.5 font-mono text-[11px] text-muted-foreground">
        <span className="truncate">2 items · round 1</span>
        <span className="shrink-0 rounded-sm bg-primary px-1.5 py-0.5 font-semibold text-primary-foreground">
          F10 sign off
        </span>
      </figcaption>
    </figure>
  );
}

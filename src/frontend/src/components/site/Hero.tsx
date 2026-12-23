import { ArrowDown } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { BADGES, GITHUB_URL, VSCODE_MARKETPLACE_URL } from "../../data/content";
import { InstallBlock } from "./InstallBlock";
import { TerminalMockup } from "./TerminalMockup";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      data-ocid="hero.section"
      className="relative overflow-hidden border-b border-border bg-background bg-dot-grid"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-hero-glow"
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-[1.05fr_1fr]">
        <div className="min-w-0">
          <p className="animate-fade-up font-mono text-xs uppercase tracking-[0.2em] text-primary">
            Local-first · zero network · zero open ports
          </p>
          <h1
            id="hero-heading"
            className="mt-4 animate-fade-up text-balance break-words font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl xl:text-7xl"
            style={{ animationDelay: "80ms" }}
          >
            Review AI agent specs and plans{" "}
            <span className="text-highlight animate-highlight-sweep text-foreground box-decoration-clone">
              in your terminal UI and VS Code
            </span>
          </h1>
          <p
            className="mt-6 max-w-xl animate-fade-up text-base text-muted-foreground md:text-lg"
            style={{ animationDelay: "160ms" }}
          >
            Annotate Markdown specs, plans, and local Git diffs inline with
            line-anchored comments and suggested edits, then feed structured
            reviews back to your agent over stdio MCP, Claude Code hooks, or
            CLI. Runs on Linux, macOS and Windows.
          </p>
          <div
            className="mt-8 animate-fade-up"
            style={{ animationDelay: "240ms" }}
          >
            <InstallBlock />
          </div>
          <div
            className="mt-6 flex flex-wrap gap-3 animate-fade-up"
            style={{ animationDelay: "320ms" }}
          >
            <a
              href="#install"
              data-ocid="hero.install.primary_button"
              className="inline-flex min-h-11 items-center gap-2 rounded-md bg-primary px-5 font-semibold text-primary-foreground transition-smooth hover:-translate-y-px hover:brightness-110 active:translate-y-0"
            >
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
              Install
            </a>
            <a
              href={VSCODE_MARKETPLACE_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="hero.vscode.secondary_button"
              className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border bg-card px-5 font-semibold text-foreground transition-smooth hover:-translate-y-px hover:border-primary/60 active:translate-y-0"
            >
              <VscVscode className="h-4 w-4" aria-hidden="true" />
              Get it for VS Code
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="hero.github.secondary_button"
              className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border px-5 font-semibold text-foreground transition-smooth hover:-translate-y-px hover:border-primary/60 active:translate-y-0"
            >
              <SiGithub className="h-4 w-4" aria-hidden="true" />
              View on GitHub
            </a>
          </div>
          <ul
            aria-label="Project facts"
            className="mt-6 flex flex-wrap gap-2 animate-fade-up"
            style={{ animationDelay: "400ms" }}
          >
            {BADGES.map((badge) => (
              <li
                key={badge}
                className="rounded-sm border border-border bg-secondary px-2 py-1 font-mono text-xs text-secondary-foreground"
              >
                {badge}
              </li>
            ))}
          </ul>
        </div>
        <div
          className="min-w-0 animate-fade-up"
          style={{ animationDelay: "200ms" }}
        >
          <TerminalMockup />
        </div>
      </div>
    </section>
  );
}

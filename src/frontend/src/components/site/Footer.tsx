import { SiGithub } from "react-icons/si";
import { GITHUB_URL, INSTALL_COMMANDS, VERSION } from "../../data/content";

export function Footer() {
  const year = new Date().getFullYear();
  const host = encodeURIComponent(window.location.hostname);
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.2fr_1fr] md:px-8">
        <div className="min-w-0">
          <p className="font-mono text-lg font-semibold">agentgloss</p>
          <p className="mt-2 max-w-sm text-sm text-muted-foreground">
            Local-first, zero-port reviewer for AI agent plans, specs, and local
            Git diffs in your terminal UI and VS Code. Free and open source
            under the MIT license.
          </p>
          <pre className="mt-5 overflow-x-auto rounded-md border border-border bg-terminal px-4 py-3 font-mono text-xs text-foreground">
            <span className="select-none text-muted-foreground">$ </span>
            {INSTALL_COMMANDS.curl}
          </pre>
        </div>
        <div className="flex flex-col gap-3 font-mono text-sm md:items-end">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="footer.github.link"
            className="inline-flex items-center gap-2 text-foreground transition-smooth hover:text-primary"
          >
            <SiGithub className="h-4 w-4" aria-hidden="true" />
            github.com/AgingChan/agentgloss
          </a>
          <a
            href={`${GITHUB_URL}/blob/main/LICENSE`}
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="footer.license.link"
            className="text-muted-foreground transition-smooth hover:text-foreground"
          >
            MIT license
          </a>
          <span className="text-muted-foreground">v{VERSION}</span>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-muted-foreground sm:flex-row sm:justify-between md:px-8">
          <p>
            © {year} agentgloss contributors. Released under the MIT license.
          </p>
          <p>
            © {year}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${host}`}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="footer.caffeine.link"
              className="underline-offset-4 transition-smooth hover:text-foreground hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

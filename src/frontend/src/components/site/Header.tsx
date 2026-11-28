import { SiGithub } from "react-icons/si";
import { GITHUB_URL, NAV_LINKS } from "../../data/content";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 md:px-8">
        <a
          href="#top"
          data-ocid="header.home.link"
          className="inline-flex items-center gap-2 font-mono text-lg font-semibold tracking-tight text-foreground transition-smooth hover:text-primary"
          aria-label="Agent Gloss home"
        >
          <img
            src="/assets/logo/icon.png"
            alt=""
            aria-hidden="true"
            width={32}
            height={32}
            className="h-8 w-8 shrink-0 rounded-md object-contain"
          />
          <span>Agent Gloss</span>
        </a>
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  data-ocid={`header.${link.id}.link`}
                  className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-smooth hover:bg-secondary hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-ocid="header.github.link"
          className="inline-flex min-h-10 items-center gap-2 rounded-md border border-border bg-card px-3 text-sm font-medium text-foreground transition-smooth hover:-translate-y-px hover:border-primary/60"
        >
          <SiGithub className="h-4 w-4" aria-hidden="true" />
          <span>GitHub</span>
        </a>
      </div>
      <nav
        aria-label="Sections"
        className="border-t border-border/60 md:hidden"
      >
        <ul className="flex gap-1 overflow-x-auto px-3 py-1.5">
          {NAV_LINKS.map((link) => (
            <li key={link.id} className="shrink-0">
              <a
                href={`#${link.id}`}
                data-ocid={`header.mobile_${link.id}.link`}
                className="inline-flex min-h-11 items-center rounded-md px-3 font-mono text-xs uppercase tracking-wider text-muted-foreground transition-smooth hover:text-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

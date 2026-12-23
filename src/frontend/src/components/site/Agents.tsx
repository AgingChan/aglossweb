import { AGENTS, RECIPES, VSCODE_MARKETPLACE_URL } from "../../data/content";
import { CopyButton } from "./CopyButton";
import { Section } from "./Section";

export function Agents() {
  return (
    <Section
      id="agents"
      label="Works with"
      title="Works with your coding agent"
      intro="Connect over zero-port stdio MCP, auto-intercept Claude Code's ExitPlanMode hook, or install a cross-agent SKILL.md and CLI recipe once."
      band
    >
      <ul aria-label="Supported agents" className="flex flex-wrap gap-3">
        {AGENTS.map((agent) => (
          <li
            key={agent}
            className="rounded-md border border-border bg-card px-4 py-2.5 font-mono text-sm text-foreground"
          >
            {agent}
          </li>
        ))}
      </ul>
      <p className="mt-5 text-sm text-muted-foreground">
        agentgloss is also on the{" "}
        <a
          href={VSCODE_MARKETPLACE_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-ocid="agents.vscode.link"
          className="font-medium text-foreground underline decoration-primary/60 underline-offset-4 transition-smooth hover:text-primary hover:decoration-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          VS Code Extension Marketplace
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        .
      </p>
      <div className="mt-10 overflow-hidden rounded-lg border border-border bg-terminal">
        <p className="border-b border-border px-4 py-2.5 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          MCP, hooks, skills & recipes
        </p>
        <ul className="divide-y divide-border">
          {RECIPES.map((recipe, i) => (
            <li
              key={recipe.command}
              data-ocid={`agents.item.${i + 1}`}
              className="flex flex-col gap-3 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <code className="block overflow-x-auto whitespace-pre font-mono text-sm text-foreground">
                  <span className="select-none text-muted-foreground">$ </span>
                  {recipe.command}
                </code>
                <span className="mt-1 block text-xs text-muted-foreground">
                  for {recipe.target}
                </span>
              </div>
              <CopyButton
                text={recipe.command}
                ocid={`agents.copy_button.${i + 1}`}
              />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

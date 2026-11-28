import { COMMANDS } from "../../data/content";
import { Section } from "./Section";

export function Commands() {
  return (
    <Section
      id="commands"
      label="Reference"
      title="Commands"
      intro="A small CLI surface: one command for you, the rest for your agent. agloss is the short command for agentgloss."
    >
      <dl className="overflow-hidden rounded-lg border border-border bg-card">
        {COMMANDS.map((cmd, i) => (
          <div
            key={cmd.name}
            data-ocid={`commands.item.${i + 1}`}
            className="grid gap-1 border-b border-border px-5 py-4 transition-smooth last:border-b-0 hover:bg-secondary/60 sm:grid-cols-[14rem_1fr] sm:gap-6"
          >
            <dt className="font-mono text-sm">
              <span className="text-muted-foreground">agloss </span>
              <span className="font-semibold text-primary">{cmd.name}</span>
            </dt>
            <dd className="text-sm text-muted-foreground">{cmd.description}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

import { STEPS } from "../../data/content";
import { Section } from "./Section";

export function HowItWorks() {
  return (
    <Section
      id="how-it-works"
      label="Workflow"
      title="How it works"
      intro="One loop between you and your coding agent. The agent asks, you gloss, the agent fixes."
      band
    >
      <ol className="relative grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        <span
          aria-hidden="true"
          className="absolute left-0 right-0 top-4 hidden h-px bg-border lg:block"
        />
        {STEPS.map((step, i) => (
          <li
            key={step.num}
            data-ocid={`how_it_works.item.${i + 1}`}
            className="relative flex flex-col"
          >
            <span className="relative inline-flex w-fit bg-muted pr-3 font-mono text-2xl font-semibold text-accent">
              {step.num}
            </span>
            <span className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              {step.actor}
            </span>
            <h3 className="mt-1 font-display text-xl font-bold tracking-tight">
              {step.title}
            </h3>
            <code className="mt-3 w-fit rounded-sm border border-border bg-terminal px-2 py-1 font-mono text-xs text-primary">
              {step.command}
            </code>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {step.body}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

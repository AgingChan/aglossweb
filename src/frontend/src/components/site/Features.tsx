import {
  Braces,
  Eye,
  FileOutput,
  Image,
  Keyboard,
  ListOrdered,
  type LucideIcon,
  MessageSquareText,
  PanelTop,
  Repeat,
} from "lucide-react";
import { FEATURES, type Feature } from "../../data/content";
import { Section } from "./Section";

const ICONS: Record<Feature["icon"], LucideIcon> = {
  message: MessageSquareText,
  list: ListOrdered,
  eye: Eye,
  image: Image,
  rounds: Repeat,
  json: Braces,
  export: FileOutput,
  keyboard: Keyboard,
  popup: PanelTop,
};

export function Features() {
  return (
    <Section
      id="features"
      label="Features"
      title="Everything a long spec review needs"
      intro="Built for documents too long to review in a chat window, and for agents that need precise, structured feedback."
    >
      <figure className="mb-12 overflow-hidden rounded-lg border border-border bg-terminal shadow-terminal">
        <img
          src="/assets/generated/agentgloss-tui-review.dim_1600x1000.jpg"
          alt="Illustration of a terminal review session: a Markdown plan with highlighted lines, an inline comment with a suggested edit shown as red strikethrough and green replacement text, and a side panel of numbered review items."
          width={1600}
          height={1000}
          loading="lazy"
          className="h-auto w-full"
        />
        <figcaption className="border-t border-border px-4 py-2 font-mono text-xs text-muted-foreground">
          Comments and suggested edits sit next to the lines they refer to.
        </figcaption>
      </figure>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feature, i) => {
          const Icon = ICONS[feature.icon];
          return (
            <li
              key={feature.title}
              data-ocid={`features.item.${i + 1}`}
              className="group rounded-md border border-border bg-card p-6 shadow-subtle transition-smooth hover:-translate-y-0.5 hover:border-primary/40"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-secondary text-primary transition-smooth group-hover:border-primary/40">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-lg font-bold tracking-tight">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {feature.body}
              </p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

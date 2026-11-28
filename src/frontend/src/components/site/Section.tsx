import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  label: string;
  title: string;
  intro?: string;
  band?: boolean;
  children: ReactNode;
}

export function Section({
  id,
  label,
  title,
  intro,
  band,
  children,
}: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      data-ocid={`${id}.section`}
      className={`scroll-mt-28 py-20 md:py-28 ${band ? "border-y border-border bg-muted/40" : "bg-background"}`}
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
          {label}
        </p>
        <h2
          id={headingId}
          className="mt-3 max-w-3xl font-display text-3xl font-bold tracking-tight md:text-5xl"
        >
          {title}
        </h2>
        {intro && (
          <p className="mt-4 max-w-2xl text-base text-muted-foreground md:text-lg">
            {intro}
          </p>
        )}
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}

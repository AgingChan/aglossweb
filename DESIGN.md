# Design Brief

## Direction

Marginalia Terminal — a warm graphite, terminal-native landing page where a chartreuse highlighter "glosses" the important words, like a reviewer marking up an agent's spec.

## Tone

Industrial/utilitarian editorial: dark-only, crisp, mono-forward, credible to developers who live in the terminal; no marketing fluff.

## Differentiation

Marker-swipe highlights (`.text-highlight`) and coral gutter annotations echo the product's review act — the page itself looks reviewed.

## Color Palette

| Token      | OKLCH            | Role                                             |
| ---------- | ---------------- | ------------------------------------------------ |
| background | 0.165 0.008 75   | warm graphite page                               |
| foreground | 0.95 0.012 90    | warm off-white text                              |
| card       | 0.205 0.009 75   | raised panels, install block, feature cards      |
| terminal   | 0.13 0.007 75    | TUI mockup window body (`bg-terminal`)           |
| primary    | 0.9 0.18 112     | chartreuse highlighter: Install CTA, highlights, focus ring |
| accent     | 0.7 0.16 38      | coral annotation: comment markers, gutter marks, step numbers (sparingly) |
| muted      | 0.235 0.009 75   | alternating section bands; muted-fg 0.7 for secondary copy |
| success    | 0.76 0.15 150    | "Copied" feedback, signed-off state              |

Theme is dark-only; `:root` and `.dark` carry identical values.

## Typography

- Display: Bricolage Grotesque — H1, H2, step titles; bold, tight tracking
- Body: Satoshi — paragraphs, nav, FAQ answers, buttons
- Mono: JetBrains Mono — install commands, badges, wordmark, section labels, keys (F10), agent chips
- Scale: hero `font-display text-5xl md:text-7xl font-bold tracking-tight`, h2 `font-display text-3xl md:text-5xl font-bold tracking-tight`, label `font-mono text-xs uppercase tracking-[0.2em] text-primary`, body `text-base md:text-lg text-muted-foreground`

## Elevation & Depth

Flat layered surfaces separated by 1px `border-border`; `shadow-subtle` on cards, `shadow-elevated` on install block, `shadow-terminal` on the TUI mockup only.

## Structural Zones

| Zone    | Background                                  | Border     | Notes                                               |
| ------- | ------------------------------------------- | ---------- | --------------------------------------------------- |
| Header  | `bg-background/80 backdrop-blur` sticky     | `border-b` | mono wordmark with `.cursor-block`, anchors, GitHub button |
| Hero    | `bg-background bg-dot-grid` + `bg-hero-glow` | —          | split: copy + install left, TUI mockup right        |
| Content | alternate `bg-background` / `bg-muted/40`   | `border-y` on muted bands | How it works, Features, Agents, Commands, FAQ |
| Footer  | `bg-card`                                   | `border-t` | mono links, license, install one-liner repeat       |

## Spacing & Rhythm

Sections `py-20 md:py-28`, container `max-w-6xl`; tight 8–12px gaps inside cards, 24–32px between cards; mono labels sit 12px above H2.

## Component Patterns

- Buttons: primary `bg-primary text-primary-foreground rounded-md font-semibold`, hover brightens + 1px lift; secondary outlined `border-border` ghost, hover `border-primary/60`
- Install block: `bg-card rounded-lg border`, mono tabs (curl | cargo) with primary underline on active, `$` prompt in muted, copy icon button → "Copied" in success
- Cards: `rounded-md` (6px) `bg-card border shadow-subtle`, hover `border-primary/40`
- Badges: square-ish `rounded-sm` mono `text-xs` chips, `bg-secondary` + border; never pills
- Terminal mockup: `rounded-lg bg-terminal shadow-terminal`, title bar with 3 dots, line numbers in muted, coral gutter comments, bottom status bar showing `F10 sign off`
- Steps: mono `01–04` in accent, connected by a hairline rail
- FAQ: accordion rows with `border-b`, chevron rotates

## Motion

- Entrance: hero copy `animate-fade-up` staggered 80ms; headline highlight `animate-highlight-sweep`; terminal lines `animate-type-line` staggered
- Hover: `transition-smooth` (0.3s) on all buttons, links, cards, copy button
- Decorative: blinking block cursor on wordmark only; reduced-motion respected

## Constraints

- Dark-only; chartreuse reserved for primary CTA, highlights, active tab, focus — never large fills
- No purple/blue gradients, no neon glow, no pill badges
- Commands always in JetBrains Mono, copyable, never truncated without horizontal scroll
- Do not depict unshipped features; one H1 only
- Preview is visual reference only: ignore its star count, pill buttons, step labels, and install URL; use PM copy (AgingChan repo)

## Signature Detail

Highlighter marker-swipe across "in your terminal" in the H1 — the page glosses itself, mirroring agentgloss's review act.

export const GITHUB_URL = "https://github.com/AgingChan/agentgloss";
export const VERSION = "1.0.1";

export const INSTALL_COMMANDS = {
  curl: "curl -fsSL https://raw.githubusercontent.com/AgingChan/agentgloss/main/install.sh | sh",
  cargo: "cargo install agentgloss",
} as const;

export const VSCODE_MARKETPLACE_URL =
  "https://marketplace.visualstudio.com/items?itemName=InnopiaPteLtd.agentgloss";

/* Hash that scrolls to the install block and selects the VS Code tab. */
export const INSTALL_VSCODE_HASH = "#install-vscode";

export const NAV_LINKS = [
  { id: "how-it-works", label: "How it works" },
  { id: "features", label: "Features" },
  { id: "agents", label: "Agents" },
  { id: "commands", label: "Commands" },
  { id: "faq", label: "FAQ" },
] as const;

export const BADGES = [
  "MIT license",
  "Rust",
  `v${VERSION}`,
  "Linux x86_64",
  "macOS Apple Silicon",
  "Windows",
  "VS Code Marketplace",
];

export interface Step {
  num: string;
  title: string;
  actor: "Agent" | "You";
  command: string;
  body: string;
}

export const STEPS: Step[] = [
  {
    num: "01",
    title: "Agent requests a review",
    actor: "Agent",
    command: "agloss request",
    body: "Your coding agent writes a spec or plan in Markdown and runs agloss request to ask for your review.",
  },
  {
    num: "02",
    title: "You review in the terminal",
    actor: "You",
    command: "agloss review",
    body: "Open the document, add comments and suggested edits anchored to exact lines, then sign off with F10.",
  },
  {
    num: "03",
    title: "Agent picks up the review",
    actor: "Agent",
    command: "agloss export | wait",
    body: "The agent runs agloss export or agloss wait, receives a numbered review and addresses each item.",
  },
  {
    num: "04",
    title: "Agent resolves the round",
    actor: "Agent",
    command: "agloss resolve",
    body: "When the items are handled, the agent runs agloss resolve. Anything unresolved carries into the next round.",
  },
];

export interface Feature {
  title: string;
  body: string;
  icon:
    | "message"
    | "list"
    | "eye"
    | "image"
    | "rounds"
    | "json"
    | "export"
    | "keyboard"
    | "popup";
}

export const FEATURES: Feature[] = [
  {
    icon: "message",
    title: "Inline comments and suggested edits",
    body: "Anchor feedback to exact lines and paragraphs instead of quoting text back into a chat box.",
  },
  {
    icon: "list",
    title: "Numbered, paste-ready review",
    body: "Every comment and edit becomes a numbered item your agent can work through one by one.",
  },
  {
    icon: "eye",
    title: "Rendered Markdown, raw toggle",
    body: "Read headings, lists, tables and code as rendered Markdown, and flip to raw source when you need it.",
  },
  {
    icon: "image",
    title: "Images, SVG and Mermaid",
    body: "Local images, SVG files and Mermaid diagrams display right in the terminal alongside the text.",
  },
  {
    icon: "rounds",
    title: "Multi-round reviews",
    body: "Unresolved items carry forward to the next revision and re-anchor by quote and context.",
  },
  {
    icon: "json",
    title: "Sidecar JSON state",
    body: "Review state lives in a sidecar JSON file next to the document, never inside your Markdown.",
  },
  {
    icon: "export",
    title: "Prompt and JSON export",
    body: "Export the review as a prompt for any agent, or as structured JSON for scripts and tooling.",
  },
  {
    icon: "keyboard",
    title: "Vim keys, standard keys, mouse",
    body: "Navigate with Vim bindings or standard keys, and click or scroll with the mouse.",
  },
  {
    icon: "popup",
    title: "tmux popup launch",
    body: "Pop the reviewer open over your agent session in a tmux popup and close it when you sign off.",
  },
];

export const AGENTS = [
  "Claude Code",
  "Codex CLI",
  "Gemini CLI",
  "OpenCode",
  "Aider",
  "VS Code",
  "Any CLI agent",
];

export const RECIPES = [
  { command: "agloss install claude", target: "Claude Code" },
  { command: "agloss install codex", target: "Codex CLI" },
  { command: "agloss install gemini", target: "Gemini CLI" },
  {
    command: "agloss install generic",
    target: "OpenCode, Aider and any CLI agent",
  },
];

export const COMMANDS = [
  {
    name: "review",
    description:
      "Open a Markdown file in the TUI, add comments and suggested edits, and sign off.",
  },
  {
    name: "request",
    description:
      "Request a human review of a spec or plan from inside an agent.",
  },
  {
    name: "wait",
    description:
      "Block until the review is signed off, then hand it to the agent.",
  },
  {
    name: "export",
    description: "Export the review as a numbered prompt or as JSON.",
  },
  {
    name: "status",
    description: "Show the current review state of a document.",
  },
  {
    name: "resolve",
    description:
      "Mark the review round as addressed once the items are handled.",
  },
  {
    name: "install",
    description: "Install an agent recipe: claude, codex, gemini or generic.",
  },
];

/* Keep in sync with the FAQPage JSON-LD in index.html. */
export const FAQS = [
  {
    q: "What is agentgloss?",
    a: "agentgloss is a free, open-source (MIT) terminal UI written in Rust for reviewing long Markdown specs and plans produced by AI coding agents. You annotate the document inline with comments and suggested edits anchored to exact lines, then hand your agent a numbered, paste-ready review.",
  },
  {
    q: "How do I review Claude Code plans with agentgloss?",
    a: "Run agloss install claude once to add the Claude Code recipe. When Claude Code writes a spec or plan, it runs agloss request. You open it with agloss review, add comments and suggested edits, and sign off with F10. Claude Code then runs agloss export or agloss wait, addresses each numbered item, and runs agloss resolve.",
  },
  {
    q: "Is agentgloss free and open source?",
    a: "Yes. agentgloss is free and released under the MIT license. The source code is on GitHub at github.com/AgingChan/agentgloss.",
  },
  {
    q: "Which platforms does agentgloss support?",
    a: "agentgloss 1.0.1 is built in Rust and supports Linux x86_64, macOS on Apple Silicon and Windows. Install it with the curl install script or with cargo install agentgloss. agentgloss is also available on the VS Code Extension Marketplace.",
  },
  {
    q: "Does agentgloss work in VS Code?",
    a: "Yes. agentgloss is available on the VS Code Extension Marketplace. Find it by searching agentgloss in the VS Code Extensions view.",
  },
  {
    q: "How is agentgloss different from reviewing in chat?",
    a: "In chat, feedback on a long spec is detached from the text and easy to lose. agentgloss anchors every comment and suggested edit to exact lines and paragraphs, renders the Markdown in your terminal, keeps review state in a sidecar JSON file, and carries unresolved items forward across review rounds by re-anchoring them by quote and context.",
  },
  {
    q: "What is the agloss command?",
    a: "agloss is the short command for agentgloss. After installing, run agloss review, agloss request and the other subcommands from your terminal.",
  },
];

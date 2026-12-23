export const GITHUB_URL = "https://github.com/AgingChan/agentgloss";
export const VERSION = "1.3.0";

export const INSTALL_COMMANDS = {
  curl: "curl -fsSL https://raw.githubusercontent.com/AgingChan/agentgloss/main/install.sh | sh",
  powershell:
    "irm https://raw.githubusercontent.com/AgingChan/agentgloss/main/install.ps1 | iex",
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
  "Zero network · zero ports",
  "Linux x86_64 & arm64",
  "macOS",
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
    command: "agloss request | hook | mcp",
    body: "Your coding agent writes a spec, plan, or diff and calls agloss request, MCP request_review, or triggers the ExitPlanMode hook automatically.",
  },
  {
    num: "02",
    title: "You review in TUI or VS Code",
    actor: "You",
    command: "agloss review | diff",
    body: "Open the document or local Git diff in your terminal or VS Code, add inline comments and suggested edits, then sign off with F10.",
  },
  {
    num: "03",
    title: "Agent picks up the review",
    actor: "Agent",
    command: "agloss export | wait",
    body: "Your agent receives the numbered, paste-ready review (or hook deny payload) and works through every anchored item.",
  },
  {
    num: "04",
    title: "Resolve, re-anchor, or gate CI",
    actor: "Agent",
    command: "agloss resolve | check",
    body: "Mark fixed items with agloss resolve. Unresolved notes re-anchor across revisions, and agloss check enforces hash-bound approval in CI.",
  },
];

export interface Feature {
  title: string;
  body: string;
  icon:
    | "message"
    | "plug"
    | "diff"
    | "sidebar"
    | "rounds"
    | "shield"
    | "image"
    | "eye"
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
    icon: "plug",
    title: "Zero-port MCP & Claude Plan hook",
    body: "Connect any MCP client over stdio with agloss mcp, or auto-intercept Claude Code ExitPlanMode via agloss hook claude-plan.",
  },
  {
    icon: "diff",
    title: "Local Git diff code review",
    body: "Run agloss diff on working-tree, staged, or branch changes and carry unresolved code-review comments across agent fixes.",
  },
  {
    icon: "sidebar",
    title: "VS Code sidebars & Mermaid viewer",
    body: "Review the same sidecar inside VS Code with Contents/Comments sidebars and a full-screen zoomable Mermaid v11 diagram viewer.",
  },
  {
    icon: "rounds",
    title: "Multi-round re-anchoring (incl. CJK)",
    body: "Unresolved items carry forward across rewrites via 3-tier quote, context, and Latin/CJK bigram matching — never silently dropped.",
  },
  {
    icon: "shield",
    title: "Living Spec CI gate & PR summary",
    body: "Approvals bind to the document SHA-256 hash. Run agloss check in CI and paste agloss summary signoff cards into pull requests.",
  },
  {
    icon: "image",
    title: "Images, SVG and Mermaid in terminal",
    body: "Local images, SVG files and Mermaid diagrams render inline with a pure-Rust pipeline and a bounded LRU cache.",
  },
  {
    icon: "eye",
    title: "Rendered Markdown, raw toggle",
    body: "Read headings, lists, CJK-aligned tables and fenced code as rendered Markdown, and flip to raw source with F3.",
  },
  {
    icon: "json",
    title: "Zero-network sidecar JSON",
    body: "No background HTTP servers, no telemetry, no outbound calls. State lives in <file>.review.json with atomic writes and file locking.",
  },
  {
    icon: "export",
    title: "Prompt and JSON export",
    body: "Export every comment and suggested edit as a numbered prompt for any agent, or as structured JSON for scripts and tooling.",
  },
  {
    icon: "keyboard",
    title: "Vim keys, standard keys, mouse",
    body: "Navigate with Vim bindings or standard keys (switch live with F2), and click, drag-select, or scroll with the mouse.",
  },
  {
    icon: "popup",
    title: "tmux popup launch",
    body: "Pop the reviewer open over your agent session in a tmux popup and return feedback directly when you sign off.",
  },
];

export const AGENTS = [
  "Claude Code",
  "Codex CLI",
  "Cursor",
  "Gemini CLI",
  "OpenCode",
  "Aider",
  "VS Code",
  "Any MCP / CLI agent",
];

export const RECIPES = [
  {
    command: "claude mcp add --scope user agentgloss -- agloss mcp",
    target: "Zero-port stdio MCP (Claude Code, Codex, Cursor, OpenCode)",
  },
  {
    command: "agloss install claude --hook",
    target: "Claude Code ExitPlanMode auto-intercept hook",
  },
  {
    command: "agloss install skill",
    target: "Cross-agent SKILL.md (Codex, Cursor, Copilot, OpenCode)",
  },
  { command: "agloss install claude", target: "Claude Code slash command" },
  { command: "agloss install codex", target: "Codex CLI (AGENTS.md)" },
  { command: "agloss install gemini", target: "Gemini CLI (GEMINI.md)" },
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
    name: "diff",
    description:
      "Review local working-tree, staged, or branch Git diffs with multi-round comment re-anchoring.",
  },
  {
    name: "mcp",
    description:
      "Run the local zero-port stdio MCP server (JSON-RPC 2.0) for any MCP-capable coding agent.",
  },
  {
    name: "hook",
    description:
      "Intercept Claude Code's ExitPlanMode PermissionRequest hook and return allow or numbered feedback.",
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
    description:
      "Show the current review round, open/stale counts, and hash-bound approval state.",
  },
  {
    name: "resolve",
    description:
      "Mark addressed review items resolved once the agent updates the file.",
  },
  {
    name: "check",
    description:
      "CI gate: verify spec files have valid approvals matching their current SHA-256 hashes.",
  },
  {
    name: "summary",
    description:
      "Emit a PR-ready Markdown or JSON review signoff summary card.",
  },
  {
    name: "install",
    description:
      "Install Claude hooks (--hook), cross-agent SKILL.md (skill), or recipes (claude, codex, gemini, generic).",
  },
];

/* Keep in sync with the FAQPage JSON-LD in index.html. */
export const FAQS = [
  {
    q: "What is agentgloss?",
    a: "agentgloss is a free, open-source (MIT) local-first reviewer written in Rust for Markdown specs, AI coding agent plans, and local Git diffs. Annotate inline in your terminal UI or VS Code with comments and suggested edits anchored to exact lines, then hand your agent a numbered review via CLI, stdio MCP, or Claude Code hooks.",
  },
  {
    q: "How do I review Claude Code plans with agentgloss?",
    a: "Run agloss install claude --hook to intercept ExitPlanMode automatically, or add the zero-port MCP server with claude mcp add --scope user agentgloss -- agloss mcp. You can also run agloss install claude for the classic request/review/export/resolve slash command workflow.",
  },
  {
    q: "Does agentgloss open a local port or send data over the network?",
    a: "No. agentgloss makes zero network calls, collects no telemetry, and opens zero TCP or HTTP ports. Both agloss mcp and the VS Code bridge communicate strictly over stdin/stdout, making it safe for air-gapped and enterprise environments.",
  },
  {
    q: "Can I review code diffs, not just Markdown plans?",
    a: "Yes. Run agloss diff (or agloss diff --staged / agloss diff main...HEAD) to turn local Git changes into a structured Markdown review artifact. You get the same TUI and VS Code review experience, and unresolved comments automatically re-anchor across code revision rounds.",
  },
  {
    q: "Is agentgloss free and open source?",
    a: "Yes. agentgloss is free and released under the MIT license. The source code is on GitHub at github.com/AgingChan/agentgloss.",
  },
  {
    q: "Which platforms does agentgloss support?",
    a: "agentgloss 1.3.0 is built in Rust and supports Linux x86_64, macOS on Apple Silicon and Windows — plus Linux arm64 and Intel macOS. Install with curl (install.sh), PowerShell (install.ps1), or cargo install agentgloss. agentgloss is also available on the VS Code Extension Marketplace.",
  },
  {
    q: "Does agentgloss work in VS Code?",
    a: "Yes. agentgloss is available on the VS Code Extension Marketplace (InnopiaPteLtd.agentgloss) with Contents/Comments sidebars and a full-screen zoomable Mermaid v11 viewer. Find it by searching agentgloss in the VS Code Extensions view — it shares the exact same *.review.json sidecar with the terminal TUI.",
  },
  {
    q: "How is agentgloss different from reviewing in chat?",
    a: "In chat, feedback on a long spec is detached from the text and easy to lose. agentgloss anchors every comment and suggested edit to exact lines and paragraphs, renders Markdown and Mermaid in your terminal or VS Code, keeps review state in a sidecar JSON file, carries unresolved items forward across rounds (including CJK text), and binds approvals to the file's SHA-256 hash for CI gating via agloss check.",
  },
  {
    q: "What is the agloss command?",
    a: "agloss is the short command for agentgloss. After installing, run agloss review, agloss diff, agloss mcp, agloss check, agloss request and the other subcommands from your terminal.",
  },
];

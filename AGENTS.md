# Project Guidance

## User Preferences

- Optimize for Google search (SEO) and AI agent discoverability
- Goal is to get more developers to download and try agentgloss
- Do not claim unshipped agentgloss features
- agentgloss is available on the VS Code Extension Marketplace; link to the Marketplace search for agentgloss until an exact listing is provided
- Use agloss as the user-facing command name
- Mention both the terminal UI and VS Code in headlines
- Link to the exact VS Code Marketplace listing https://marketplace.visualstudio.com/items?itemName=InnopiaPteLtd.agentgloss

## Accepted Requirements

- A home page for agentgloss that encourages users to download and try it
- Optimized for Google search (SEO) and AI agent discoverability
- The home page announces that agentgloss supports VS Code
- The home page says agentgloss is available on the VS Code Extension Marketplace
- Some enhancement to the page

## Verified Commands

- **typecheck**: `pnpm typecheck`
- **fix**: `pnpm fix`
- **build**: `pnpm build`

## Learnings

- FAQ copy lives in src/frontend/src/data/content.ts FAQS and is duplicated in the index.html FAQPage JSON-LD; keep both in sync
- Radix AccordionTrigger already renders inside an h3 header; never nest a heading inside the trigger
- index.html canonical, sitemap.xml and robots.txt use the guessed domain agentgloss.caffeine.xyz; update when the real live domain is known
- The install Copy button's Copied label is transient; e2e checks should not rely on it
- html scroll-padding-top and per-section scroll-mt add up; use only one anchor offset
- #install-vscode hash, or the agentgloss:select-vscode window event (for repeat clicks), opens the VS Code tab in the install block
- react-icons/si has no VS Code icon; use VscVscode from react-icons/vsc
- VS Code Marketplace link points to the search URL https://marketplace.visualstudio.com/search?term=agentgloss&target=VSCode; no extension ID is known
- The CLI command is agloss (short for agentgloss); the product name, crate (cargo install agentgloss) and Marketplace search term stay agentgloss
- agentgloss supports Linux x86_64, macOS Apple Silicon and Windows, and is built in Rust; platforms appear in BADGES, FAQS, index.html JSON-LD and public/llms.txt
- The hero headline and the og/twitter titles read 'Review AI agent specs and plans in your terminal UI and VS Code'
- Saved e2e flows home-page-tour and vscode-faq-and-agents check the agloss command copy and the Windows platforms FAQ
- VS Code Marketplace listing is https://marketplace.visualstudio.com/items?itemName=InnopiaPteLtd.agentgloss (extension ID InnopiaPteLtd.agentgloss); it lives in VSCODE_MARKETPLACE_URL in src/frontend/src/data/content.ts and is hard-coded 3 times in public/llms.txt
- The VS Code install tab link label is 'Install from the Marketplace'
- The hero 'Get it for VS Code' button in src/frontend/src/components/site/Hero.tsx links directly to VSCODE_MARKETPLACE_URL in a new tab; it no longer uses the #install-vscode hash or the agentgloss:select-vscode event
- Saved e2e flows vscode-install-option and vscode-marketplace-listing-link open the VS Code tab via the Install method tabs, not the hero button; curl install text appears in more than one place on the page so never expectNoText it
- The browser title bar (<title> in src/frontend/index.html) reads exactly 'Agent Gloss'; og:title, twitter:title and JSON-LD still use the longer agentgloss wording
- Saved e2e flow title-bar-name covers the title-bar change
- The visible header brand in src/frontend/src/components/site/Header.tsx reads 'Agent Gloss' with no blinking block (the cursor-block class was removed); the blinking block the user saw was this header brand, not the browser title
- The unused .cursor-block::after caret-blink CSS remains in src/frontend/src/index.css; do not re-add the cursor-block class to the header brand
- The footer brand in Footer.tsx still reads agentgloss
- The header brand in src/frontend/src/components/site/Header.tsx shows /assets/logo/icon.png (h-8 w-8, rounded, aria-hidden) before the 'Agent Gloss' text; logo files live in src/frontend/public/assets/logo/ (icon.png, review-icon-dark.svg, review-icon-light.svg; the SVGs are unused 16px glyphs)
- Saved e2e flow home-page-tour also covers the header logo next to the Agent Gloss name

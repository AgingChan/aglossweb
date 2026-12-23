import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ExternalLink } from "lucide-react";
import { useEffect, useState } from "react";
import {
  INSTALL_COMMANDS,
  INSTALL_VSCODE_HASH,
  VSCODE_MARKETPLACE_URL,
} from "../../data/content";
import { CopyButton } from "./CopyButton";

const TAB_CLASS =
  "relative rounded-none border-b-2 border-transparent bg-transparent px-4 py-2.5 font-mono text-sm text-muted-foreground shadow-none transition-smooth hover:text-foreground data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-foreground data-[state=active]:shadow-none";

/* Fired by the "Get it for VS Code" CTA so repeat clicks work even when the hash is unchanged. */
export const SELECT_VSCODE_EVENT = "agentgloss:select-vscode";

function CommandLine({ command, id }: { command: string; id: string }) {
  return (
    <div className="flex items-start gap-3 px-4 py-4">
      <pre className="min-w-0 flex-1 overflow-x-auto font-mono text-sm leading-relaxed text-foreground">
        <span className="select-none text-muted-foreground">$ </span>
        {command}
      </pre>
      <CopyButton text={command} ocid={`install.${id}.copy_button`} />
    </div>
  );
}

function VsCodePanel() {
  return (
    <div className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="min-w-0 text-sm leading-relaxed text-foreground">
        Open the Extensions view in VS Code and search{" "}
        <code className="rounded-sm bg-secondary px-1.5 py-0.5 font-mono text-secondary-foreground">
          agentgloss
        </code>
        .
      </p>
      <a
        href={VSCODE_MARKETPLACE_URL}
        target="_blank"
        rel="noopener noreferrer"
        data-ocid="install.vscode.link"
        className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-md border border-border bg-secondary px-3 text-sm font-medium text-foreground transition-smooth hover:-translate-y-px hover:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:translate-y-0"
      >
        Install from the Marketplace
        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    </div>
  );
}

export function InstallBlock() {
  const [tab, setTab] = useState("curl");

  useEffect(() => {
    const selectVsCode = () => {
      setTab("vscode");
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      document
        .getElementById("install")
        ?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    };
    const onHash = () => {
      if (window.location.hash === INSTALL_VSCODE_HASH) selectVsCode();
    };
    onHash();
    window.addEventListener("hashchange", onHash);
    window.addEventListener(SELECT_VSCODE_EVENT, selectVsCode);
    return () => {
      window.removeEventListener("hashchange", onHash);
      window.removeEventListener(SELECT_VSCODE_EVENT, selectVsCode);
    };
  }, []);

  return (
    <div
      id="install"
      className="scroll-mt-28 overflow-hidden rounded-lg border border-border bg-card shadow-elevated"
    >
      <Tabs value={tab} onValueChange={setTab}>
        <TabsList
          aria-label="Install method"
          className="h-auto w-full justify-start rounded-none border-b border-border bg-transparent p-0"
        >
          <TabsTrigger
            value="curl"
            className={TAB_CLASS}
            data-ocid="install.curl.tab"
          >
            curl
          </TabsTrigger>
          <TabsTrigger
            value="powershell"
            className={TAB_CLASS}
            data-ocid="install.powershell.tab"
          >
            PowerShell
          </TabsTrigger>
          <TabsTrigger
            value="cargo"
            className={TAB_CLASS}
            data-ocid="install.cargo.tab"
          >
            cargo
          </TabsTrigger>
          <TabsTrigger
            value="vscode"
            className={TAB_CLASS}
            data-ocid="install.vscode.tab"
          >
            VS Code
          </TabsTrigger>
        </TabsList>
        <TabsContent value="curl" className="mt-0">
          <CommandLine command={INSTALL_COMMANDS.curl} id="curl" />
        </TabsContent>
        <TabsContent value="powershell" className="mt-0">
          <CommandLine command={INSTALL_COMMANDS.powershell} id="powershell" />
        </TabsContent>
        <TabsContent value="cargo" className="mt-0">
          <CommandLine command={INSTALL_COMMANDS.cargo} id="cargo" />
        </TabsContent>
        <TabsContent value="vscode" className="mt-0">
          <VsCodePanel />
        </TabsContent>
      </Tabs>
    </div>
  );
}

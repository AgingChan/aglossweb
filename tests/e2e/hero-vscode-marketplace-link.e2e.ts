// Generated from tests/e2e/specs/hero-vscode-marketplace-link.json (spec 462a18253d76b1d7). Edit the spec, not this file.
import { test } from "@e2e-dev/web";
import type { Agent } from "e2e";
import { expect } from "e2e";

/** Steps this flow's recording found already done; strict replay skips them, as they have nothing to replay. */
const skippedSteps: readonly number[] = JSON.parse(process.env.CAFFEINE_E2E_SKIP_STEPS ?? "[]");

const recording = process.env.CAFFEINE_E2E_MODE === "record" || process.env.CAFFEINE_E2E_MODE === "heal";

/** Whether `holds` turns true within the assertion timeout. */
async function eventually(holds: () => Promise<boolean>): Promise<boolean> {
  const deadline = Date.now() + 5000;
  for (;;) {
    if (await holds()) return true;
    if (Date.now() >= deadline) return false;
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
}

function flowChecks() {
  let failed = 0;
  return {
    /** Spec check `index`: a failure fails a strict replay at once and is kept otherwise. */
    async check(index: number, verify: () => Promise<void>, holds: () => Promise<boolean>): Promise<void> {
      if (!recording) return verify();
      if (failed === 0) {
        try {
          return await verify();
        } catch (error) {
          if ((error as { code?: unknown }).code !== "ASSERTION_FAILED") throw error;
        }
      } else if (await eventually(holds)) {
        return;
      }
      failed += 1;
      expect.soft(false, `check ${String(index)}`).toBe(true);
    },
    /** A prose judgment recorded in the report as evidence; it never fails the test and runs only while recording with no failed check. */
    async advise(agent: Agent, assertion: string): Promise<void> {
      if (!recording || failed > 0) return;
      try {
        await agent.assert(assertion);
      } catch {
        return;
      }
    },
  };
}

test("hero-vscode-marketplace-link", async ({ app, agent, browser }) => {
  const flow = flowChecks();
  await app.open("/");

  if (!skippedSteps.includes(0)) await agent.act("Press the Get it for VS Code button", { maxModelCalls: 20 });
  await flow.check(0, async () => { await expect(browser).toHaveURL(new RegExp("^https?://[^/]+/?(?:[?#].*)?$")); }, async () => new RegExp("^https?://[^/]+/?(?:[?#].*)?$").test(await browser.url()));
  await flow.advise(agent, "Pressing Get it for VS Code opens https://marketplace.visualstudio.com/items?itemName=InnopiaPteLtd.agentgloss in a new tab while the home page stays open");
});

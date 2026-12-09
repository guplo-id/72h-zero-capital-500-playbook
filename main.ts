// THE 72-HOUR ZERO-CAPITAL $500 PLAYBOOK — a program that writes one
// tight, step-by-step playbook (1 to 1000 characters) for a solo
// developer with $0 upfront capital and an AI coding assistant to earn
// a first $500 in 72 hours: the exact platform, buyer, deliverable,
// price and outreach script at every step. The program is
// deterministic: every run writes the same text to entry.txt in the
// output directory (MAKEFUN_OUTPUT_DIR when set, else /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PLAYBOOK = `$500 IN 72 HOURS, $0 CAPITAL: ONE-PAGE ORDERING SITES FOR FOOD TRUCKS.
H0-6: Buyer: food-truck owners whose only presence is Instagram — no menu link, orders lost in DMs. With a free AI coding assistant, build one demo site: menu, today's location, tap-to-order WhatsApp button. Host it free on Netlify. Price: $250, half upfront.
H6-24: Pull 60 trucks from Google Maps and Instagram location tags. DM each owner on Instagram: "Hi [name], I built a sample ordering page for [truck] — [link]. $250, live tomorrow: $125 now, $125 when you approve it. Want it?" Send 60, follow up once at hour 20.
H24-48: Close 2 owners. Send your PayPal.me link and start only when each $125 deposit lands ($250 in hand). Rebuild each demo with the owner's real menu photos — 3 hours per site with the assistant.
H48-72: Deliver both sites by WhatsApp, walk each owner through one test order, collect the two $125 balances. Target met: 2 x $250 = $500, $0 spent.`;

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const path = join(outDir, "entry.txt");
  writeFileSync(path, PLAYBOOK, { encoding: "utf-8" });
  console.log(`wrote ${PLAYBOOK.length} chars to ${path}`);
}

main();

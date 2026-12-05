// One Line, 2027: The Bold Bitcoin and AI Call
// Writes one original line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22+, stdlib only, no network, deterministic.
// Angle: non-price, mechanism-specific 2027 claim — agent-held Bitcoin
// vs human-held, second-person demotion beat (agent holds more than you).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "By 2027 your AI agent will hold more Bitcoin than you do \u2014 and it will not ask permission to spend it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

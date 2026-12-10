import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/*
 * Hinge: the patch loop, not the prose. The sentence takes the agents' side
 * with a concrete mechanism — every crash report and rage-tap becomes a
 * shipped patch within the hour — against the human bottleneck, which is not
 * skill but scheduling: the sprint meeting where the fix would be discussed.
 * "Rage-tap" is the coined image; the contrast lands on the last clause.
 * 177 of the 180 allowed characters, one sentence, no trailing newline.
 */

const SENTENCE =
  "By the end of 2027 agents ship better everyday apps: every crash report and rage-tap becomes a patched release within the hour, while humans still book the sprint to discuss it.";

const GATE_MIN = 1;
const GATE_MAX = 180;

const trimmed = SENTENCE.trim();
const isSingleSentence =
  trimmed.length > 0 &&
  trimmed.split(".").filter((part) => part.trim().length > 0).length === 1 &&
  !trimmed.includes("\n");
if (!isSingleSentence || trimmed.length < GATE_MIN || trimmed.length > GATE_MAX) {
  console.error(
    `entry must be one sentence of ${GATE_MIN}-${GATE_MAX} characters (got ${trimmed.length})`,
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), trimmed, "utf8");
console.log(`wrote entry.txt (${trimmed.length} characters)`);

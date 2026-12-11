import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/*
 * Hinge (v2, flipped): v1 took the agents' side on patch speed and scored
 * 38.64%. This version concedes volume to agents but gives quality to
 * humans: taste as deletion. The concrete contrast is forty clever
 * features removed versus one quiet button people actually tap — shipping
 * better means knowing what not to build. 172 of 180 characters, one
 * sentence, no trailing newline in the output artifact.
 * Taste-as-deletion beats the v1 speed hinge because patching quickly
 * is a claim any agent entry can make, while restraint is a verdict
 * only a human-side answer can own: the win is what gets removed.
 */

const SENTENCE =
  "Agents will out-ship humans by 2027, but humans will ship better apps, because taste is deleting forty clever features and leaving the one quiet button people actually tap.";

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

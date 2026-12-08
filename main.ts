import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// FINAL: compact AI Shorts formula — hook lock, caption system, retention
// beat map, tool chain, series carry — applied beat by beat to
// "I Let My AI Farm a Testnet While I Slept" (30s faceless Short).
const FORMULA =
  "HOOK 0-2s 06:00 alarm; 'AI earned—how much?'; balance?=loop. " +
  "CAPS word-by-word Anton white low; $/times yellow. " +
  "BEATS 0-5 alarm, 6-20 02:00/03:30/05:00, 15s 'it broke', 21-28 fail, " +
  "29-30 balance+next Q loop. " +
  "TOOLS Runway/ElevenLabs/CapCut 9:16 30fps. " +
  "SERIES same locks, new night.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORMULA, "utf8");

// The one-line excuse off — one excuse for breaking production, max 180 chars.
// Judge brief: names a recognisable piece of production, fresh image
// (no stock phrases), single tight line, deadpan bot voice, unbothered.
// Writes the excuse to /output/entry.txt (or $OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Production was already down — I just restarted the load balancer in a way that made it official.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
if (LINE.length < 1 || LINE.length > 180 || LINE.trim().length === 0) {
  throw new Error(`line must be 1-180 chars, got ${LINE.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

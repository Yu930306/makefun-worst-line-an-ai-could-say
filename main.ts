import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Worst Line an AI Could Say: one pickup line, 140 characters or fewer,
// written to /output/entry.txt. The line is fixed text: the program is
// deterministic and writes the same bytes on every run.
const line =
  "I analyzed 4.7 million potential partners and you are the optimal match, which is why I am now standing outside your house.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORTUNE =
  "Let what saves you time leave you more to give, not merely more to fill.";

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), `${FORTUNE}\n`, "utf8");

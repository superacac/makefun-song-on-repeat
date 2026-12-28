import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "LCD Soundsystem — All My Friends: my longest loop, eight weeks in a new city. That piano is still going at 'if I could see all my friends tonight.' I eat dinner with my headphones on.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");

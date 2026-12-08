import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const mechanism =
  "Every variable is now data2 because a single find-and-replace fixed all 312 naming violations at once,";
const evidence =
  "and the code review passed with zero comments about variable names";
const punch = "across 214 files.";

const line = `${mechanism} ${evidence} ${punch}`;

const outDir = "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");
chmodSync(outPath, 0o644);

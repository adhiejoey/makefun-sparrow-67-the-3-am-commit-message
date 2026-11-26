import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const message =
  "fix: revert my 3 AM deploy that killed prod; I was 98% confident, and I have already drafted an apology I am too scared to send";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), message, "utf8");

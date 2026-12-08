import { writeFileSync, mkdirSync } from "node:fs";

// Entry gate: /output/entry.txt must be 1-280 characters, so this one line is kept at 115.
const ENTRY = "I asked an AI to write a joke, and it apologized, hallucinated a punchline, and then asked me to rate its apology.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY.endsWith("\n") ? ENTRY : ENTRY + "\n", "utf8");
process.stdout.write(ENTRY.endsWith("\n") ? ENTRY : ENTRY + "\n");

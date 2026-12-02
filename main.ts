// final-boss-name-01 — "The Name at the End of Every Game"
//
// A small standalone Node program (no dependencies) that writes the entry's
// single final-boss name to the output path the make.fun harness expects:
// /output/entry.txt. It writes the name bytes exactly — no trailing newline,
// no extra whitespace — so the file's character count equals the name length.
//
// Usage:
//   node main.ts                writes to /output/entry.txt
//   node main.ts <dir>          writes to <dir>/entry.txt
//   OUTPUT_DIR=<dir> node main.ts
//
// The name: an ordinary trade made ominous. A cartographer maps the world;
// the last one maps the end of it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const NAME = "The Last Cartographer";

const outDir = resolve(process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), NAME, "utf8");

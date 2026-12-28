// Song-on-repeat entry (cap 200 chars): writes /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "'Fast Car' by Tracy Chapman, 847 plays: I restart 'leave tonight or live and die this way' because at 63 my dad finally did, and Mum now drives his truck.";
const OUTPUT_DIR = "/output";
const OUTPUT_PATH = "/output/entry.txt";

if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.includes("\n")) {
  throw new Error("entry out of bounds");
}
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, { encoding: "utf8" });

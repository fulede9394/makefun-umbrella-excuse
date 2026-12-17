// Testimony from the missing umbrella, delivered dry.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const confession = {
  denial: "I didn't vanish, I eloped with a gust of wind",
  complaint: "you only ever opened me when you needed something",
  promise: "he at least takes me places, mostly other people's hallways",
};

function render(c: typeof confession): string {
  return `${c.denial} — ${c.complaint}, and ${c.promise}.`;
}

const line = render(confession);
if (line.length > 280 || line.includes("\n")) throw new Error("one line only");

const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(folder, { recursive: true });
writeFileSync(join(folder, "entry.txt"), line + "\n", "utf8");
console.log(line.length);

// The Cat's One-Line Resignation Letter
// slug: u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, at most 25 words: a house cat formally resigns
// from living with its human, effective immediately.
const entry =
  "Effective immediately, I resign and will be joining the neighbor, whose door opens promptly and whose lap has never once stood up mid-meeting.";

const outputDir = (): string => process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function main(): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), entry + "\n", "utf8");
}

main();

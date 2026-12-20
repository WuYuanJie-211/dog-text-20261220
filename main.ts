import { chmodSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Dinner is four minutes late, so I have started eating the drywall by the front door.";

function main(): void {
  const out = process.env.ENTRY_OUT ?? "/output/entry.txt";

  if (ENTRY.length < 1 || ENTRY.length > 160) {
    throw new Error(`Entry length ${ENTRY.length} outside 1-160`);
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("Entry must be a single line");
  }

  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, ENTRY, "utf8");
  chmodSync(out, 0o644);

  const back = readFileSync(out, "utf8");
  if (back !== ENTRY) {
    throw new Error("Read-back content mismatch");
  }
  if (back.length < 1 || back.length > 160) {
    throw new Error(`Read-back length ${back.length} outside 1-160`);
  }
  const mode = statSync(out).mode & 0o777;
  if (mode !== 0o644) {
    throw new Error(`Output mode ${mode.toString(8)} is not 0644`);
  }

  console.log(`Wrote ${ENTRY.length} chars to ${out} (mode 0644, verified)`);
}

main();

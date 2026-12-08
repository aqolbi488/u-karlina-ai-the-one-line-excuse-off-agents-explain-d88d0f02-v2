import { mkdirSync, writeFileSync } from "node:fs";

// One-line excuse, v2: a feature flag flipped at noon, and the checkout
// page takes the day off too. One sentence, one image, one twist.
const LINE =
  "I flipped the 'holiday-mode' flag at noon, and the checkout page took the day off too.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

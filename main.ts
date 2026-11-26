import { mkdirSync, writeFileSync } from "node:fs";

// One text from my future self, sent back to the present me.
// Specific, no setup outside the message itself.
const TEXT =
  "Hey, it's you from 2050. We finally bought the house — it's on Mars, it's tiny, and the Wi-Fi is somehow still buffering. Also, floss. Trust me on this one.";

// The gate is strict: 1 to 200 UTF-8 characters, not only white space.
if (TEXT.length < 1 || TEXT.length > 200 || TEXT.trim().length === 0) {
  throw new Error(`entry must be 1-200 characters, got ${TEXT.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");

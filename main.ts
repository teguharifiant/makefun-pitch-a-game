// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Lighthouse Keeper: each night you pick one ship to save — the rest sink, and by morning their captains' letters wash up on your shore.";

if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${ENTRY.length}`);
}

// The gate wants one line: a pitch split over lines is not a one-line pitch.
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

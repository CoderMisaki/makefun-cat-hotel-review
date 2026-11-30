// Cat Hotel Review: One Line, No Mercy
// Writes a single one-line hotel review, in a cat's voice, to /output/entry.txt.
// Gate: UTF-8 text, 1-159 characters, not only whitespace. Deterministic:
// the same line is written on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "Four stars: warm bed, slow room service, and housekeeping moved my sunbeam again with no apology — I am never checking out.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");

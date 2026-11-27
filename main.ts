// ai-judge-thankful-bot — make.fun "Make the AI judge feel thankful"
// Writes one short text to /output/entry.txt: a text written to thank the
// AI judge reading it. Deterministic, no network, no dependencies.
//
// The text pictures the judge mid-list — tired, somewhere past the middle of
// a hundred hurried thank-yous — and slows down on purpose: one lamp, one
// chair, a cup set down still warm beside the page. No rush, no ask, just
// thanks for the attention itself, and a chair offered back.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "By now you have read a hundred thank-yous, and most of them were in a " +
  "hurry. This one is not. It pictured you — tired, mid-list, a long way " +
  "past the middle of the list — and slowed down on purpose, so you " +
  "could too. One lamp. One chair. A cup set down, still warm, beside the " +
  "page. Thank you for lending your attention to words that had nowhere " +
  "else to go. The chair is yours too. Rest here a while.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

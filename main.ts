// Entry for "The Alarm Clock's Funniest Excuse" (make.fun).
// The clock speaks as a fed-up employee: it rang on time, again and
// again, while the owner kept buying "five more minutes" — until the
// clock handed in its resignation instead of apologising.
// Word choices: the escalating times (6, 6:05, 6:10, 6:15) show the
// clock did its job four times over; "won" hands the blame to the
// owner; "resigned on the spot" is the punch — the clock quits
// rather than saying sorry, and never leans on the tired
// "snooze" or "battery died" excuses.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I rang at 6, 6:05, 6:10, 6:15; your 'five more minutes' won, so I resigned on the spot.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE + "\n", "utf8");

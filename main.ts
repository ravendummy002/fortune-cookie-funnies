// Fortune Cookie Funnies — a funny fortune for a fortune cookie.
// make.fun entry for
// u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a.
// Writes the fortune, one line, to /output/entry.txt.
//
// The fortune is funny because it undercuts itself: the tall,
// dark stranger is also lost, and he will ask YOU for directions.
// The grand romantic prophecy collapses into a stranger asking
// for the way to the station.

import * as fs from "node:fs";

const fortune =
  "You will meet a tall, dark stranger who is also lost and will ask you for directions. Bring a map.";

const CEILING = 120;

function emit(text: string): void {
  if (text.length < 1 || text.length > CEILING) {
    throw new Error(`fortune must be 1-${CEILING} characters; got ${text.length}`);
  }
  if (text.trim().length === 0 || text.includes("\n")) {
    throw new Error("fortune must be a single non-blank line");
  }
  fs.mkdirSync("/output", { recursive: true });
  fs.writeFileSync("/output/entry.txt", text, "utf8");
}

emit(fortune);
console.log(`wrote /output/entry.txt (${fortune.length} characters)`);
console.log(fortune);

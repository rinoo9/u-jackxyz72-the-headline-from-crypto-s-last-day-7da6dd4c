// The Headline From Crypto's Last Day.
// A newspaper obituary headline for the day crypto died: solemn in form,
// absurd in substance — the family asks for privacy and one last bull run.
//
// Structure of the joke, in three beats:
//   1. "After 17 Years, Crypto Passes Away" — the obituary lede, as if
//      crypto were a person with a lifespan (Bitcoin's whitepaper, 2008).
//   2. "Family Requests Privacy" — the standard obituary courtesy line.
//   3. "and One Final Bull Run" — the punchline: even in death, the
//      family cannot resist asking the market for one last pump.
import { mkdirSync, writeFileSync } from "node:fs";

const HEADLINE =
  "After 17 Years, Crypto Passes Away; Family Requests Privacy and One Final Bull Run";

// Headlines for this bounty must be a single line of 1-200 characters.
if (HEADLINE.length < 1 || HEADLINE.length > 200) {
  console.error(
    `Headline must be 1-200 characters, got ${HEADLINE.length}.`,
  );
  process.exit(1);
}

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, HEADLINE + "\n", "utf8");

import { mkdirSync, writeFileSync } from "node:fs";

// The Headline From Crypto's Last Day — one line, written verbatim.
const HEADLINE =
  "After 17 Years, Crypto Passes Away; Family Requests Privacy and One Final Bull Run";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", HEADLINE + "\n", "utf8");

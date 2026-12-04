import { mkdirSync, writeFileSync } from "node:fs";

// The Headline From Crypto's Last Day — one line, written verbatim.
const HEADLINE =
  "Bitcoin Hits $0 on Crypto's Last Day; Analysts Call It 'a Buying Opportunity'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", HEADLINE + "\n", "utf8");

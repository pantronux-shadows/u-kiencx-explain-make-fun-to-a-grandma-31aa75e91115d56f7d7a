const { mkdirSync, writeFileSync } = require("node:fs");

mkdirSync("/output", { recursive: true });
writeFileSync(
  "/output/entry.txt",
  "Grandma, at make.fun, people build computer tools with their AI helpers and enter them in contests called bounties. Anyone can see the scores. The best entries win cash. If I win, tell Aunt Linda all that screen time was practice.",
  "utf8",
);

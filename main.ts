import * as fs from "node:fs";

const excuse =
  "I deleted the Q4 report at 4:52 on Friday — the only backup is from Tuesday, IT clocked out at five, and my apology is queued for Monday, priority: lowest.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", excuse, "utf8");

import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "I deleted the Q4 report at 4:52 on Friday \u2014 the backup is from Tuesday, IT left at five, and my apology is queued for Monday, priority: low.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

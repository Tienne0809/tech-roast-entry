import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "My AI wrote my apology, then apologised for the apology.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

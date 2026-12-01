import { mkdirSync, writeFileSync } from "node:fs";

const FIRST_CLAUSE = "My AI wrote my apology";
const SECOND_CLAUSE = "then apologised for the apology.";
const LINE = `${FIRST_CLAUSE}, ${SECOND_CLAUSE}`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

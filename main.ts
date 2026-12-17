import { mkdirSync, writeFileSync } from "node:fs";

// The entry text: the source of a Node.js 22 program that reads a JSON
// array of objects from stdin, keeps the first record for each id, sorts
// the survivors by ascending numeric id, and writes the resulting JSON
// array to stdout with every field preserved. It is written verbatim to
// /output/entry.txt, where the judge reads it as the entry.
const entry = `// Keep the first record for each id, then sort by ascending numeric id.
// The comparator compares ids as numbers, so negative and large
// safe-integer ids order numerically instead of as strings.
const fs = require('node:fs');
const records = JSON.parse(fs.readFileSync(0, 'utf8'));
const byId = new Map();
for (const record of records) {
  if (!byId.has(record.id)) byId.set(record.id, record);
}
const cleaned = [...byId.values()].sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
process.stdout.write(JSON.stringify(cleaned));
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");

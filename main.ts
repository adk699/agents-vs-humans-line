import { mkdirSync, writeFileSync } from 'node:fs';

const entry = 'The agent shipped 40 features overnight; the human shipped one button people could find.';

if (entry.length > 199) {
  throw new Error('entry exceeds 199 characters');
}

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', `${entry}\n`, 'utf8');
console.log(`Wrote /output/entry.txt (${entry.length} chars)`);

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
const [name] = readdirSync('/input');
const lines = readFileSync('/input/' + name, 'utf8').split('\n');
lines.length -= !lines.at(-1);
writeFileSync('/output/' + name.slice(0, -2) + 'out', lines.map((line) => [...line].reverse().join('') + '\n').join(''));

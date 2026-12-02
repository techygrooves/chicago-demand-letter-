// Lists every [[placeholder]] still in the site config. Exit code 1 if any remain.
// Run before connecting the real domain: npm run check:launch
import { readFileSync } from 'node:fs';

const files = ['src/config/site.ts'];
const problems = [];
for (const file of files) {
  readFileSync(file, 'utf8')
    .split('\n')
    .forEach((line, i) => {
      for (const m of line.matchAll(/PLACEHOLDER\('([^']+)'\)/g)) problems.push(`${file}:${i + 1}  ${m[1]}`);
    });
}
const intake = readFileSync('src/config/site.ts', 'utf8');
if (/provider:\s*'none'/.test(intake)) problems.push("src/config/site.ts  intake.provider is 'none' (form will not send)");

if (problems.length) {
  console.error('Not ready to launch. Replace these values:\n  ' + problems.join('\n  '));
  process.exit(1);
}
console.log('No placeholders remain. Site config is ready for launch review.');

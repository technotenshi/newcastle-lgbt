// Mechanical checks for news articles. Judgment rules (stance, source fidelity) stay with
// docs/editorial-checklist.md; this covers only what a script can decide.
//
// Usage: node scripts/verify-content.mjs content/news/<file>.md [...]

import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

// Articles state findings. These phrases narrate our own checking instead.
const RESEARCH_NARRATION = /\b(?:we (?:have )?(?:found (?:no|none|nothing)|did not|do not know|could not|cannot (?:say|confirm|verify|determine)|were unable)|no [\w -]{0,30}?(?:we (?:read|found|checked|reviewed))|(?:records?|memos?|documents?|copies) we (?:read|reviewed|checked))\b/i;

const lineNumber = (text, index) => text.slice(0, index).split('\n').length;

export function checkArticle(text) {
  const problems = [];
  const match = /^---\n([\s\S]*?)\n---\n/.exec(text);
  if (!match) return ['missing frontmatter'];

  const frontmatter = match[1];
  const body = text.slice(match[0].length);
  const bodyStart = lineNumber(text, match[0].length);

  for (const key of ['title', 'date', 'order', 'slug', 'image', 'imageHeader']) {
    if (!new RegExp(`^${key}:`, 'm').test(frontmatter)) problems.push(`missing frontmatter field: ${key}`);
  }

  const alt = /^image:\n(?:[ \t]+.*\n)*?[ \t]+alt:[ \t]*"(.*)"/m.exec(frontmatter)?.[1];
  if (alt !== undefined && (alt.length < 50 || alt.length > 250)) {
    problems.push(`image.alt is ${alt.length} characters, expected 50 to 250`);
  }

  text.split('\n').forEach((line, i) => {
    if (line.includes('\u2014')) problems.push(`line ${i + 1}: em dash`);
  });

  if (!body.trimStart().startsWith(':Dateline')) problems.push('body must open with :Dateline');

  const [prose, ...sourceParts] = body.split(/^## Sources[ \t]*$/m);

  prose.split('\n').forEach((line, i) => {
    if (line.startsWith('>')) return;
    // Other people's words are allowed to say "we did not".
    const ours = line.replace(/"[^"]*"|\u201c[^\u201d]*\u201d/g, '""');
    const narration = RESEARCH_NARRATION.exec(ours);
    if (narration) {
      problems.push(`line ${bodyStart + i}: research narration "${narration[0]}" (state the finding, or cut it)`);
    }
  });

  const refs = [...new Set([...body.matchAll(/\[\^(\d+)\](?!:)/g)].map(m => Number(m[1])))];
  const defs = [...body.matchAll(/^\[\^(\d+)\]:/gm)].map(m => Number(m[1]));
  if (refs.length === 0 && defs.length === 0) return problems;

  if (refs.some((n, i) => n !== i + 1)) problems.push('footnotes are not numbered in first-appearance order');
  if (defs.some((n, i) => n !== i + 1)) problems.push('footnote definitions are not in numeric order');
  const undefinedRefs = refs.filter(n => !defs.includes(n));
  const unusedDefs = defs.filter(n => !refs.includes(n));
  if (undefinedRefs.length) problems.push(`footnotes without a definition: ${undefinedRefs.join(', ')}`);
  if (unusedDefs.length) problems.push(`definitions never cited: ${unusedDefs.join(', ')}`);
  if (sourceParts.length === 0) problems.push('footnotes need a ## Sources section');

  return problems;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const files = process.argv.slice(2);
  let failed = 0;
  for (const file of files) {
    const problems = checkArticle(readFileSync(file, 'utf8'));
    if (problems.length) failed += 1;
    for (const problem of problems) console.error(`${file}: ${problem}`);
  }
  console.log(`${files.length} article(s) checked, ${failed} with problems.`);
  process.exitCode = failed ? 1 : 0;
}

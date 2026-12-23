import assert from 'node:assert/strict';
import test from 'node:test';
import { checkArticle } from './verify-content.mjs';

const ALT = 'Neighbors of several backgrounds talk together outside a city hall.';

const article = (body, { alt = ALT } = {}) => `---
title: "Title"
date: "2026-12-22"
order: 1
slug: "slug"
image:
  path: "assets/images/news/a.png"
  alt: "${alt}"
imageHeader:
  path: "assets/images/news/b.png"
  alt: "Teaser."
---

:Dateline ${body}
`;

const sourced = body => article(`${body}

## Sources

[^1]: One.
[^2]: Two.`);

test('accepts a well formed article', () => {
  assert.deepEqual(checkArticle(sourced('First.[^1] Second.[^2] First again.[^1]')), []);
});

test('accepts an article without citations', () => {
  assert.deepEqual(checkArticle(article('Short announcement.')), []);
});

test('flags research narration', () => {
  for (const sentence of [
    'We found no record of it.',
    'No record we read shows that.',
    'The memos we read did not say.',
    'We did not determine whether it applied.',
    'We do not know how it works.',
    'So we cannot say what it asks.',
  ]) {
    const problems = checkArticle(article(sentence));
    assert.equal(problems.length, 1, sentence);
    assert.match(problems[0], /research narration/);
  }
});

test('allows other people to say the same words in quotes', () => {
  assert.deepEqual(checkArticle(article('The mayor said, "we did not check."\n\n> We found no problem.')), []);
});

test('does not flag plain findings', () => {
  assert.deepEqual(checkArticle(article('The city has published no rule. Read our guide.')), []);
});

test('flags footnotes out of order, missing and unused', () => {
  assert.match(checkArticle(sourced('Second.[^2] First.[^1]'))[0], /first-appearance/);
  assert.match(checkArticle(sourced('First.[^1] Second.[^2] Third.[^3]')).join(), /without a definition: 3/);
  assert.match(checkArticle(sourced('First.[^1]')).join(), /never cited: 2/);
});

test('flags em dashes and a short image.alt, not a short teaser', () => {
  const problems = checkArticle(article('A \u2014 B.', { alt: 'Too short.' }));
  assert.equal(problems.length, 2);
  assert.match(problems.join(), /image\.alt is 10 characters/);
  assert.match(problems.join(), /em dash/);
});

test('does not backtrack on a long run of indented blank lines', () => {
  const text = `---\nimage:\n${'\t\t\n'.repeat(40)}---\n\n:Dateline Text.\n`;
  const started = Date.now();
  checkArticle(text);
  assert.ok(Date.now() - started < 1000);
});

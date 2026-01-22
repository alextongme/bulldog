import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { formatters } from '../relay/formatters/index.js';

const GOLDEN = JSON.parse(
  readFileSync(fileURLToPath(new URL('../data/formatters.golden.json', import.meta.url)), 'utf8'),
);

const COVERED = ['headline', 'dek', 'byline', 'kicker'];

for (const name of COVERED) {
  test(`${name} matches golden`, () => {
    for (const row of GOLDEN.rows) {
      assert.equal(formatters[name](row.input), row.expected[name], `${name} on ${row.label}`);
    }
  });
}

test('headline drops a trailing period and curls quotes', () => {
  assert.equal(formatters.headline({ headline: 'Budget Passes.' }), 'Budget Passes');
  assert.equal(formatters.headline({ headline: 'He said "no"' }), 'He said “no”');
});

test('dek clips on a word boundary', () => {
  const long = `${'word '.repeat(60)}end`;
  const clipped = formatters.dek({ dek: long });
  assert.ok(clipped.length <= 181, `got ${clipped.length}`);
  assert.ok(clipped.endsWith('…'));
  assert.ok(!clipped.includes('wor…'));
});

test('byline handles nothing, one name, and a list', () => {
  assert.equal(formatters.byline({ byline: '' }), '');
  assert.equal(formatters.byline({ byline: 'By JANE OKONKWO' }), 'By Jane Okonkwo');
  assert.equal(
    formatters.byline({ byline: 'a smith, b jones and c ruiz' }),
    'By A Smith, B Jones and C Ruiz',
  );
});

test('kicker falls back to title case for unknown sections', () => {
  assert.equal(formatters.kicker({ kicker: 'us news' }), 'U.S.');
  assert.equal(formatters.kicker({ kicker: 'local politics' }), 'Local Politics');
});

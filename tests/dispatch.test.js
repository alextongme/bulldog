import test from 'node:test';
import assert from 'node:assert/strict';
import { adapt, sortByRecency } from '../dispatch/feeds.js';
import { normalize, kickerFor, SCHEMA_VERSION } from '../dispatch/schema.js';
import { dedupe } from '../dispatch/dedupe.js';
import { ingest } from '../dispatch/index.js';

const wire = {
  feed: 'newsroom',
  sourceId: 'nr-1',
  headline: '  Budget   Passes  ',
  dek: 'A dek.',
  byline: 'Jane Okonkwo',
  publishedAt: 1785180120,
  canonicalUrl: 'https://newsroom.example.com/us-news/budget-passes',
};

test('adapters flatten every feed to the same shape', () => {
  const a = adapt('newsroom', { id: 'x', title: 'T', published: 1, url: 'u' });
  const b = adapt('wirehouse', { ref: 'x', hed: 'T', time: 1, permalink: 'u' });
  assert.deepEqual(Object.keys(a).sort(), Object.keys(b).sort());
});

test('adapt rejects a feed we do not have an adapter for', () => {
  assert.throws(() => adapt('nope', {}), /unknown feed/);
});

test('normalize collapses whitespace and stamps the schema version', () => {
  const record = normalize(wire);
  assert.equal(record.headline, 'Budget Passes');
  assert.equal(record.schemaVersion, SCHEMA_VERSION);
});

test('normalize refuses an item with no headline', () => {
  assert.throws(() => normalize({ ...wire, headline: '' }), /no headline/);
});

test('normalize refuses a publishedAt that is not a whole number', () => {
  assert.throws(() => normalize({ ...wire, publishedAt: 1785180120.5 }), /non-integer/);
});

test('the kicker comes off the first path segment', () => {
  assert.equal(kickerFor('https://newsroom.example.com/us-news/budget-passes'), 'us news');
  assert.equal(kickerFor('not a url'), 'news');
});

test('dedupe keeps the highest priority feed for a shared url', () => {
  const kept = dedupe([
    { ...wire, feed: 'syndicate-eu', sourceId: 'eu-1' },
    { ...wire, feed: 'newsroom', sourceId: 'nr-1' },
  ]);
  assert.equal(kept.length, 1);
  assert.equal(kept[0].feed, 'newsroom');
});

test('sortByRecency puts the newest first', () => {
  const sorted = sortByRecency([{ publishedAt: 1 }, { publishedAt: 3 }, { publishedAt: 2 }]);
  assert.deepEqual(
    sorted.map((item) => item.publishedAt),
    [3, 2, 1],
  );
});

test('ingest reads the sample and reports what it dropped', () => {
  const { records, rejected } = ingest();
  assert.ok(records.length > 0);
  assert.equal(rejected.length, 1);
  assert.match(rejected[0].reason, /no headline/);
});

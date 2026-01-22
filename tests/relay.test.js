import test from 'node:test';
import assert from 'node:assert/strict';
import { toSlug, urlKey } from '../relay/lib/urlkey.js';
import { fieldsFor, project } from '../relay/partners.js';
import { render, syndicate } from '../relay/index.js';
import { ingest } from '../dispatch/index.js';

const record = {
  schemaVersion: 3,
  feed: 'newsroom',
  sourceId: 'nr-88412',
  headline: 'The Ferry & the Tunnel: A Harbor Town Picks',
  dek: 'A dek.',
  byline: 'By JANE OKONKWO',
  kicker: 'business',
  publishedAt: 1785192840,
  canonicalUrl: 'https://newsroom.example.com/business/ferry-and-tunnel-vote',
};

test('toSlug expands an ampersand and drops a leading article', () => {
  assert.equal(toSlug('The Ferry & the Tunnel'), 'ferry-and-the-tunnel');
});

test('toSlug folds accents', () => {
  assert.equal(toSlug('Sofía Ruiz Añejo'), 'sofia-ruiz-anejo');
});

test('toSlug clips whole words, never mid word', () => {
  const slug = toSlug('a '.repeat(1) + 'antidisestablishmentarianism '.repeat(4));
  assert.ok(slug.length <= 72, `got ${slug.length}`);
  assert.ok(!slug.endsWith('-'));
  assert.ok(slug.split('-').every((word) => word === 'antidisestablishmentarianism'));
});

test('toSlug never returns an empty key', () => {
  assert.equal(toSlug('!!!'), 'untitled');
  assert.equal(toSlug(''), 'untitled');
});

test('urlKey pins the slug to the source id', () => {
  assert.equal(urlKey(record), 'ferry-and-the-tunnel-a-harbor-town-picks-nr-88412');
});

test('render adds the formatted fields and the url key', () => {
  const rendered = render(record);
  assert.equal(rendered.byline, 'By Jane Okonkwo');
  assert.equal(rendered.kicker, 'Business');
  assert.ok(rendered.urlKey.startsWith('ferry-and-the-tunnel'));
});

test('a v1 partner gets three fields and nothing else', () => {
  const payload = project(render(record), 1);
  assert.deepEqual(Object.keys(payload).sort(), fieldsFor(1).slice().sort());
});

test('syndicate projects every record down to the partner version', () => {
  const { records } = ingest();
  const payloads = syndicate(records, 'harbor-press');
  assert.ok(payloads.length > 0);
  for (const payload of payloads) {
    assert.deepEqual(Object.keys(payload).sort(), fieldsFor(1).slice().sort());
  }
});

test('syndicate refuses a partner we do not know', () => {
  assert.throws(() => syndicate([], 'nobody'), /unknown partner/);
});

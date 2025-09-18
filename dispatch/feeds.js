import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const SAMPLE_PATH = fileURLToPath(new URL('../data/wire-sample.json', import.meta.url));

/**
 * Each upstream wire sends us a different envelope. The adapters below flatten
 * them to one intermediate shape before normalize() ever sees them:
 *
 *   { feed, sourceId, headline, dek, byline, publishedAt, canonicalUrl }
 *
 * Adding a feed means adding an adapter here and a case in FEEDS. Nothing
 * downstream should ever branch on `feed`.
 */

const ADAPTERS = {
  newsroom: (item) => ({
    feed: 'newsroom',
    sourceId: item.id,
    headline: item.title,
    dek: item.summary ?? '',
    byline: item.author ?? '',
    publishedAt: item.published,
    canonicalUrl: item.url,
  }),

  'syndicate-eu': (item) => ({
    feed: 'syndicate-eu',
    sourceId: item.guid,
    headline: item.headline,
    dek: item.standfirst ?? '',
    byline: item.byline ?? '',
    publishedAt: item.ts,
    canonicalUrl: item.link,
  }),

  wirehouse: (item) => ({
    feed: 'wirehouse',
    sourceId: item.ref,
    headline: item.hed,
    dek: item.sub ?? '',
    byline: item.writer ?? '',
    publishedAt: item.time,
    canonicalUrl: item.permalink,
  }),
};

export const FEEDS = Object.keys(ADAPTERS);

export function adapt(feed, item) {
  const adapter = ADAPTERS[feed];
  if (!adapter) throw new Error(`unknown feed: ${feed}`);
  return adapter(item);
}

/** Sort newest first. Wires do not agree on ordering and half of them lie. */
export function sortByRecency(items) {
  return [...items].sort((a, b) => b.publishedAt - a.publishedAt);
}

/**
 * Reads the checked-in wire payload. In production this is three HTTP polls on
 * a timer; the sample exists so the CLI and the tests run with no network.
 */
export function readSample() {
  const raw = JSON.parse(readFileSync(SAMPLE_PATH, 'utf8'));
  return raw.batches.flatMap(({ feed, items }) => items.map((item) => adapt(feed, item)));
}

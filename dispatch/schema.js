export const SCHEMA_VERSION = 3;

/**
 * The normalized record. Everything downstream of Dispatch reads this shape and
 * nothing else, so adapters are free to be as ugly as the wire they came from.
 */
export function normalize(item) {
  if (!item.headline) throw new Error(`item ${item.sourceId} has no headline`);
  if (!Number.isInteger(item.publishedAt)) {
    throw new Error(`item ${item.sourceId} has a non-integer publishedAt`);
  }

  return {
    schemaVersion: SCHEMA_VERSION,
    feed: item.feed,
    sourceId: String(item.sourceId),
    headline: collapse(item.headline),
    dek: collapse(item.dek),
    byline: collapse(item.byline),
    kicker: kickerFor(item.canonicalUrl),
    publishedAt: item.publishedAt,
    canonicalUrl: item.canonicalUrl,
  };
}

/** The section a story ran in, which upstream only tells us via the URL. */
export function kickerFor(canonicalUrl) {
  try {
    const [, section] = new URL(canonicalUrl).pathname.split('/');
    return section ? section.replace(/-/g, ' ') : 'news';
  } catch {
    return 'news';
  }
}

function collapse(value) {
  return String(value ?? '')
    .replace(/\s+/g, ' ')
    .trim();
}

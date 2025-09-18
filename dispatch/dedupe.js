/**
 * Two wires carrying the same story is the normal case, not the exception.
 * We keep the copy from the feed we trust most and drop the rest.
 */
const FEED_PRIORITY = ['newsroom', 'wirehouse', 'syndicate-eu'];

function rank(feed) {
  const index = FEED_PRIORITY.indexOf(feed);
  return index === -1 ? FEED_PRIORITY.length : index;
}

/** Same canonical URL means same story, whatever the wires call it. */
export function dedupe(records) {
  const best = new Map();

  for (const record of records) {
    const key = record.canonicalUrl;
    const incumbent = best.get(key);
    if (!incumbent || rank(record.feed) < rank(incumbent.feed)) {
      best.set(key, record);
    }
  }

  return [...best.values()];
}

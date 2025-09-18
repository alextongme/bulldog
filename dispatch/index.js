import { readSample, sortByRecency } from './feeds.js';
import { normalize } from './schema.js';
import { dedupe } from './dedupe.js';

/**
 * The whole of Dispatch: pull the batches, normalize each item, drop the
 * duplicates, hand Relay a list it can render without knowing where anything
 * came from.
 */
export function ingest({ source = readSample } = {}) {
  const items = source();
  const records = [];
  const rejected = [];

  for (const item of items) {
    try {
      records.push(normalize(item));
    } catch (error) {
      rejected.push({ sourceId: item.sourceId, reason: error.message });
    }
  }

  return { records: sortByRecency(dedupe(records)), rejected };
}

export { normalize, SCHEMA_VERSION } from './schema.js';

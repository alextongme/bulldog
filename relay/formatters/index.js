import { headline } from './headline.js';
import { dek } from './dek.js';
import { byline } from './byline.js';
import { kicker } from './kicker.js';

/**
 * Every formatter takes a normalized record and returns a display string.
 * Relay applies all of them; partners pick the ones they render.
 */
export const formatters = {
  headline,
  dek,
  byline,
  kicker,
};

// TODO(relay): publishedAt still goes out raw and every partner formats it
// themselves, which is why three of them disagree about the date on the same
// story. Owning the display string here is the fix.

export function formatAll(record) {
  return Object.fromEntries(
    Object.entries(formatters).map(([name, format]) => [name, format(record)]),
  );
}

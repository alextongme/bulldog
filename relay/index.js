import { formatAll } from './formatters/index.js';
import { urlKey } from './lib/urlkey.js';
import { PARTNERS, project } from './partners.js';

/** One normalized record, fully rendered, before anyone projects it down. */
export function render(record) {
  return {
    ...record,
    ...formatAll(record),
    urlKey: urlKey(record),
  };
}

/** What actually goes over the wire to one partner. */
export function syndicate(records, partnerId) {
  const partner = PARTNERS[partnerId];
  if (!partner) throw new Error(`unknown partner: ${partnerId}`);

  return records.map((record) => project(render(record), partner.version));
}

export { PARTNERS } from './partners.js';

/**
 * Partners are on different integration versions and we cannot make them all
 * upgrade at once, so the outbound payload is projected down to whatever
 * version a partner signed for.
 */
const FIELDS_BY_VERSION = {
  1: ['headline', 'canonicalUrl', 'publishedAt'],
  2: ['headline', 'dek', 'canonicalUrl', 'publishedAt', 'urlKey'],
  3: ['headline', 'dek', 'byline', 'kicker', 'canonicalUrl', 'publishedAt', 'urlKey'],
};

export const PARTNERS = {
  'ledger-group': { version: 3 },
  'coastal-weekly': { version: 2 },
  'harbor-press': { version: 1 },
};

export function fieldsFor(version) {
  return FIELDS_BY_VERSION[version] ?? FIELDS_BY_VERSION[1];
}

export function project(rendered, version) {
  const fields = fieldsFor(version);
  const payload = {};

  for (const field of fields) {
    if (rendered[field] !== undefined) payload[field] = rendered[field];
  }

  return payload;
}

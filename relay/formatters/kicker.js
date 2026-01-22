const OVERRIDES = {
  'us news': 'U.S.',
  'world news': 'World',
  business: 'Business',
  culture: 'Culture',
  news: 'News',
};

/** The little label above the headline on a partner card. */
export function kicker(record) {
  const raw = String(record.kicker ?? '').trim().toLowerCase();
  if (OVERRIDES[raw]) return OVERRIDES[raw];

  return raw
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

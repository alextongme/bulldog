const LEADING_STOPWORDS = new Set(['the', 'a', 'an']);
const MAX_SLUG_LENGTH = 72;

const TRANSLITERATIONS = {
  à: 'a', á: 'a', â: 'a', ä: 'a', ã: 'a', å: 'a',
  è: 'e', é: 'e', ê: 'e', ë: 'e',
  ì: 'i', í: 'i', î: 'i', ï: 'i',
  ò: 'o', ó: 'o', ô: 'o', ö: 'o', õ: 'o',
  ù: 'u', ú: 'u', û: 'u', ü: 'u',
  ñ: 'n', ç: 'c', ß: 'ss',
};

const FOLDABLE = /[àáâäãåèéêëìíîïòóôöõùúûüñçß]/g;

/**
 * Headline to URL slug.
 *
 *   toSlug("The Ferry & the Tunnel")  ->  "ferry-and-the-tunnel"
 */
export function toSlug(headline) {
  const folded = String(headline ?? '')
    .toLowerCase()
    .replace(FOLDABLE, (char) => TRANSLITERATIONS[char] ?? char)
    .replace(/&/g, ' and ');

  const words = folded
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean);

  while (words.length > 1 && LEADING_STOPWORDS.has(words[0])) {
    words.shift();
  }

  const kept = [];
  let length = 0;
  for (const word of words) {
    const next = length === 0 ? word.length : length + 1 + word.length;
    if (next > MAX_SLUG_LENGTH) break;
    kept.push(word);
    length = next;
  }

  return kept.join('-') || 'untitled';
}

/** The key partners cache against, and the one that ends up in the permalink. */
export function urlKey(record) {
  return `${toSlug(record.headline)}-${record.sourceId}`;
}

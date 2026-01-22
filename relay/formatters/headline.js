const CURLY_OPEN = '“';
const CURLY_CLOSE = '”';

/**
 * Partners render headlines as-is, so anything we do not fix here ships.
 * Trailing periods are the single most common thing the wires get wrong.
 */
export function headline(record) {
  let text = String(record.headline ?? '').trim();

  text = text.replace(/\.$/, '');
  text = text.replace(/"([^"]*)"/g, `${CURLY_OPEN}$1${CURLY_CLOSE}`);
  text = text.replace(/\s+/g, ' ');

  return text;
}

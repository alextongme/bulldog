/**
 * Wires send bylines as anything from "Jane Doe" to "By JANE DOE and JOHN ROE".
 * Partners want one shape: "By Jane Doe and John Roe".
 */
export function byline(record) {
  const raw = String(record.byline ?? '').trim();
  if (!raw) return '';

  const names = raw
    .replace(/^by\s+/i, '')
    .split(/\s*(?:,|\band\b|&)\s*/i)
    .map((name) => name.trim())
    .filter(Boolean)
    .map(titleCase);

  if (names.length === 0) return '';
  if (names.length === 1) return `By ${names[0]}`;

  return `By ${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
}

function titleCase(name) {
  return name
    .toLowerCase()
    .split(/\s+/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

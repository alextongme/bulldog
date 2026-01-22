const MAX_DEK_LENGTH = 180;

/** Partner cards clip at roughly two lines, so we clip first and control it. */
export function dek(record) {
  const text = String(record.dek ?? '').trim();
  if (text.length <= MAX_DEK_LENGTH) return text;

  const cut = text.slice(0, MAX_DEK_LENGTH);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace === -1 ? cut : cut.slice(0, lastSpace)).replace(/[,;:]$/, '')}…`;
}

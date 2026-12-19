export type InlineSegment = { text: string; href?: string };

const LINK_PATTERN = /\[([^\]\n]+)\]\((https:\/\/[^\s)]+)\)/g;

/**
 * Splits a content paragraph into plain text and links. Only Markdown-style
 * [label](https://...) links are recognized; anything else stays plain text.
 */
export function splitInlineLinks(text: string): InlineSegment[] {
  const segments: InlineSegment[] = [];
  let lastIndex = 0;
  for (const match of text.matchAll(LINK_PATTERN)) {
    const index = match.index ?? 0;
    if (index > lastIndex) segments.push({ text: text.slice(lastIndex, index) });
    segments.push({ text: match[1], href: match[2] });
    lastIndex = index + match[0].length;
  }
  if (lastIndex < text.length) segments.push({ text: text.slice(lastIndex) });
  return segments;
}

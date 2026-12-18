/** A stable, readable anchor for a heading (Latin and Devanagari letters kept). */
export function headingId(text: string): string {
  return (
    text
      .replace(/\*\*/g, '')
      .toLowerCase()
      .replace(/[^\p{L}\p{M}\p{N}]+/gu, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 64) || 'section'
  );
}

/** The `## ` headings of a Prose body, as [id, label] pairs for "On this page". */
export function proseHeadings(blocks: readonly string[]): [string, string][] {
  return blocks.filter((b) => b.startsWith('## ')).map((b) => [headingId(b.slice(3).trim()), b.slice(3).trim()]);
}

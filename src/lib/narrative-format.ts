/** Preserve explicit speaker changes; never infer a speaker or rewrite story facts. */
export function narrativeParagraphs(narrative: string): string[] {
  return narrative
    .replace(/\r\n?/g, "\n")
    .replace(/\\n/g, "\n")
    .replace(/([^\n])\s+(?=—\s*[A-ZÀ-Ý“])/g, "$1\n")
    .split(/\n+/)
    .flatMap((line) => {
      const text = line.trim();
      if (!text) return [];
      if (/^(?:—|–|-|“)/.test(text)) return [text];
      // Legacy single-block scenes are broken only at sentence boundaries.
      const sentences = text.match(/[^.!?]+(?:[.!?]+[”"]?(?=\s|$)|$)/g) ?? [text];
      const paragraphs: string[] = [];
      let paragraph = "";
      let count = 0;
      for (const sentence of sentences) {
        if (paragraph && (count >= 3 || `${paragraph} ${sentence}`.split(/\s+/).length > 55)) {
          paragraphs.push(paragraph);
          paragraph = "";
          count = 0;
        }
        paragraph = `${paragraph} ${sentence.trim()}`.trim();
        count += 1;
      }
      if (paragraph) paragraphs.push(paragraph);
      return paragraphs;
    });
}

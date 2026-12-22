export function NarrativeContent({ narrative }: { narrative: string }) {
  const paragraphs = narrative
    .split(/\n\s*\n|\n/)
    .map((part) => part.trim())
    .filter(Boolean);

  return (
    <div className="max-w-2xl space-y-4 font-reading text-[1.12rem] leading-[1.75] text-foreground/90 sm:text-[1.2rem] sm:leading-[1.8]">
      {paragraphs.map((paragraph, index) => (
        <p key={`${index}-${paragraph.slice(0, 24)}`}>{paragraph}</p>
      ))}
    </div>
  );
}

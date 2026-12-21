export function NarrativeContent({ narrative }: { narrative: string }) {
  const paragraphs = narrative
    .split(/\n\s*\n|\n/)
    .map((part) => part.trim())
    .filter(Boolean);

  return (
    <div className="space-y-5 font-reading text-[1.35rem] leading-[1.65] text-foreground/90 sm:text-[1.45rem]">
      {paragraphs.map((paragraph, index) => (
        <p
          key={`${index}-${paragraph.slice(0, 24)}`}
          className={
            index === 0
              ? "first-letter:float-left first-letter:mr-2 first-letter:font-display first-letter:text-6xl first-letter:font-semibold first-letter:leading-[0.8] first-letter:text-terracotta"
              : undefined
          }
        >
          {paragraph}
        </p>
      ))}
    </div>
  );
}

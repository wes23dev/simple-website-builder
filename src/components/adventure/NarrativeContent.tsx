interface NarrativeContentProps {
  narrative: string;
}

export function NarrativeContent({ narrative }: NarrativeContentProps) {
  const paragraphs = narrative
    .replace(/\r\n/g, "\n")
    .split(/\n\s*\n/)
    .map((part) => part.replace(/\s*\n\s*/g, " ").trim())
    .filter(Boolean);

  return (
    <div className="story-prose mx-auto max-w-[66ch] font-reading text-[1.18rem] leading-[1.9] tracking-[0.005em] text-foreground/90 sm:text-[1.28rem] sm:leading-[1.95]">
      {paragraphs.map((paragraph, index) => {
        const isDialogue = /^(—|–|-|“)/.test(paragraph);

        return isDialogue ? (
          <p
            key={`dialogue-${index}`}
            className="story-dialogue my-6 border-l-2 border-terracotta/55 py-1 pl-5 pr-2 text-[1.08em] italic text-foreground sm:pl-6"
          >
            {paragraph}
          </p>
        ) : (
          <p
            key={`paragraph-${index}`}
            className={index === 0 ? "story-opening" : "my-5"}
          >
            {paragraph}
          </p>
        );
      })}
    </div>
  );
}

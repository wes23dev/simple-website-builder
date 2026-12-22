import { narrativeParagraphs } from "@/lib/narrative-format";

interface NarrativeContentProps {
  narrative: string;
}

export function NarrativeContent({ narrative }: NarrativeContentProps) {
  return (
    <div className="story-prose">
      {narrativeParagraphs(narrative).map((paragraph, index) => (
        <p
          key={index}
          style={{ animationDelay: `${Math.min(index * 75, 450)}ms` }}
          className={`story-reading-line ${/^(—|–|-|“)/.test(paragraph) ? "story-dialogue" : "story-paragraph"}`}
        >
          {paragraph}
        </p>
      ))}
    </div>
  );
}

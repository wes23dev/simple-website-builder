import { narrativeParagraphs } from "@/lib/narrative-format";

interface NarrativeContentProps {
  narrative: string;
}

export function NarrativeContent({ narrative }: NarrativeContentProps) {
  return (
    <div className="story-prose story-text-enter">
      {narrativeParagraphs(narrative).map((paragraph, index) => (
        <p
          key={index}
          className={/^(—|–|-|“)/.test(paragraph) ? "story-dialogue" : "story-paragraph"}
        >
          {paragraph}
        </p>
      ))}
    </div>
  );
}

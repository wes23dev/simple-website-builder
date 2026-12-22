import { ArrowUpRight } from "lucide-react";
import type { Choice } from "@/lib/adventure-schema";

interface ChoiceCardProps {
  choice: Choice;
  index: number;
  disabled: boolean;
  onChoose: (choiceId: string) => void;
}

export function ChoiceCard({ choice, index, disabled, onChoose }: ChoiceCardProps) {
  return (
    <button
      type="button"
      data-testid={`choice-${choice.id}`}
      disabled={disabled}
      onClick={() => onChoose(choice.id)}
      style={{ animationDelay: `${index * 90}ms` }}
      className="story-choice story-choice-enter group grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl border border-border bg-card px-4 py-4 text-left shadow-[0_10px_25px_-24px_var(--shadow-story)] transition-all hover:-translate-y-0.5 hover:border-primary/55 hover:bg-secondary/35 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-55 sm:px-5 sm:py-5"
    >
      <span className="flex size-8 items-center justify-center rounded-full bg-secondary font-display text-sm font-semibold text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="min-w-0 font-sans text-sm font-medium leading-6 text-foreground sm:text-[0.95rem]">
        {choice.text}
      </span>
      <ArrowUpRight
        className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
        aria-hidden="true"
      />
    </button>
  );
}

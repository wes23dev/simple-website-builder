import { CircleAlert, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ErrorStateProps {
  message: string;
  onRetry: () => void;
  disabled?: boolean;
}

export function ErrorState({ message, onRetry, disabled = false }: ErrorStateProps) {
  return (
    <div className="rounded-2xl border border-destructive/25 bg-destructive/8 p-5" role="alert">
      <div className="flex items-start gap-3">
        <CircleAlert className="mt-0.5 size-5 shrink-0 text-destructive" aria-hidden="true" />
        <div>
          <h2 className="font-sans text-sm font-semibold text-foreground">
            A história fez uma pequena pausa
          </h2>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">
            {message} Suas escolhas continuam aqui.
          </p>
        </div>
      </div>
      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={disabled}
        onClick={onRetry}
        className="mt-4 min-h-11 rounded-full border-destructive/30 bg-card px-4 text-destructive hover:bg-destructive/10"
      >
        <RotateCcw aria-hidden="true" />
        Tentar novamente
      </Button>
    </div>
  );
}

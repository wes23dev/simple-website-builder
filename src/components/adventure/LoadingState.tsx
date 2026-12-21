import { Feather } from "lucide-react";

interface LoadingStateProps {
  sceneNumber?: number;
  restarting?: boolean;
}

export function LoadingState({ sceneNumber = 1, restarting = false }: LoadingStateProps) {
  const message = restarting
    ? "Uma nova versão da sua história está sendo imaginada..."
    : sceneNumber === 1
      ? "As primeiras páginas estão sendo escritas..."
      : sceneNumber === 6
        ? "As últimas linhas estão encontrando seu lugar..."
        : "O próximo capítulo está tomando forma...";

  return (
    <div
      className="flex items-center justify-center gap-3 rounded-2xl border border-border/80 bg-secondary/35 px-5 py-5 text-center"
      role="status"
      aria-live="polite"
    >
      <Feather className="size-5 shrink-0 animate-pulse text-terracotta" aria-hidden="true" />
      <p className="font-display text-xl italic text-muted-foreground">{message}</p>
    </div>
  );
}

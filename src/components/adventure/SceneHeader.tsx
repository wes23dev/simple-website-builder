import { Progress } from "@/components/ui/progress";
import { TOTAL_SCENES } from "@/lib/adventure-schema";

export function SceneHeader({ sceneNumber }: { sceneNumber: number }) {
  const progress = (sceneNumber / TOTAL_SCENES) * 100;

  return (
    <div className="mb-9">
      <div className="mb-3 flex items-center justify-between gap-4 text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">
        <span>
          Cena {sceneNumber} de {TOTAL_SCENES}
        </span>
        <span>{Math.round(progress)}%</span>
      </div>
      <Progress
        value={progress}
        className="h-1.5 bg-secondary"
        aria-label={`Progresso da aventura: cena ${sceneNumber} de ${TOTAL_SCENES}`}
      />
    </div>
  );
}

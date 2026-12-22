import { useEffect, useRef } from "react";
import { SceneIllustration } from "./SceneIllustration";
import { BookHeart, Compass, RotateCcw, Sparkles } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { Button } from "@/components/ui/button";
import type { AdventureSession } from "@/lib/adventure-state";
import { SceneHeader } from "./SceneHeader";
import { NarrativeContent } from "./NarrativeContent";
import { LoadingState } from "./LoadingState";
import { ErrorState } from "./ErrorState";

interface EndingPageProps {
  session: AdventureSession;
  isLoading: boolean;
  error?: string;
  onRestart: () => void;
  onNewAdventure: () => void;
  onRetry: () => void;
}

export function EndingPage({
  session,
  isLoading,
  error,
  onRestart,
  onNewAdventure,
  onRetry,
}: EndingPageProps) {
  const ending = session.scene;
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "start", behavior: "instant" });
  }, [ending.title]);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader storyLabel="Aventura concluída" />
      <main className="paper-texture pb-16">
        <div className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
          <SceneHeader sceneNumber={6} />
          <article className="story-enter book-chapter">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
              O desfecho
            </p>
            <h1
              ref={heading}
              tabIndex={-1}
              className="mb-8 font-display text-4xl font-semibold leading-[1.05] tracking-[-0.025em] sm:text-5xl"
            >
              {ending.title}
            </h1>
            <SceneIllustration key={ending.title} scene={ending} />
            <NarrativeContent narrative={ending.narrative} />
          </article>

          <div className="my-12 flex items-center gap-4" aria-hidden="true">
            <span className="h-px flex-1 bg-border" />
            <Sparkles className="size-5 text-terracotta" />
            <span className="h-px flex-1 bg-border" />
          </div>

          <section className="text-center" aria-labelledby="fim-da-historia">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Fim desta aventura
            </p>
            <h2
              id="fim-da-historia"
              className="mt-3 font-display text-4xl font-semibold tracking-[-0.02em] sm:text-5xl"
            >
              Sua história chegou ao fim.
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-base leading-7 text-muted-foreground">
              Mas toda escolha deixa uma porta entreaberta para uma nova possibilidade.
            </p>
          </section>

          <section
            className="mt-10 rounded-3xl border border-border bg-card p-5 shadow-[0_20px_50px_-35px_var(--shadow-story)] sm:p-8"
            aria-labelledby="caminho-percorrido"
          >
            <div className="flex items-center gap-3">
              <Compass className="size-5 text-terracotta" aria-hidden="true" />
              <h3 id="caminho-percorrido" className="font-display text-3xl font-semibold">
                O caminho que você percorreu
              </h3>
            </div>
            <div className="mt-6 space-y-6">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  Tema da aventura
                </h4>
                <p className="mt-2 font-display text-2xl italic leading-snug">{session.theme}</p>
              </div>
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  Resumo da jornada
                </h4>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">
                  {ending.continuitySummary}
                </p>
              </div>
              {ending.clues.length > 0 ? (
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    Principais descobertas
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {ending.clues.slice(-5).map((clue) => (
                      <li key={clue} className="flex gap-2 text-sm leading-6 text-foreground/85">
                        <span
                          className="mt-2.5 size-1.5 shrink-0 rounded-full bg-terracotta"
                          aria-hidden="true"
                        />
                        {clue}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  Decisões mais importantes
                </h4>
                <ol className="mt-3 space-y-3">
                  {session.history.map((record) => (
                    <li
                      key={`${record.sceneNumber}-${record.choiceId}`}
                      className="grid grid-cols-[auto_1fr] gap-3 text-sm leading-6"
                    >
                      <span className="flex size-6 items-center justify-center rounded-full bg-secondary font-display text-xs font-semibold text-primary">
                        {record.sceneNumber}
                      </span>
                      <span className="text-foreground/85">{record.choiceText}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              type="button"
              size="lg"
              disabled={isLoading}
              onClick={onRestart}
              className="h-12 flex-1 rounded-full font-semibold"
            >
              <RotateCcw aria-hidden="true" />
              Viver novamente
            </Button>
            <Button
              type="button"
              size="lg"
              variant="outline"
              disabled={isLoading}
              onClick={onNewAdventure}
              className="h-12 flex-1 rounded-full border-primary/35 bg-card font-semibold text-primary hover:bg-secondary/50"
            >
              <Sparkles aria-hidden="true" />
              Nova aventura
            </Button>
          </div>
          <div className="mt-6 space-y-4">
            {isLoading ? <LoadingState restarting /> : null}
            {error && !isLoading ? <ErrorState message={error} onRetry={onRetry} /> : null}
          </div>
        </div>
      </main>
    </div>
  );
}

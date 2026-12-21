import { SiteHeader } from "@/components/SiteHeader";
import type { AdventureSession } from "@/lib/adventure-state";
import { SceneHeader } from "./SceneHeader";
import { NarrativeContent } from "./NarrativeContent";
import { ChoiceCard } from "./ChoiceCard";
import { LoadingState } from "./LoadingState";
import { ErrorState } from "./ErrorState";

interface AdventurePageProps {
  session: AdventureSession;
  isLoading: boolean;
  error?: string;
  onChoose: (choiceId: string) => void;
  onRetry: () => void;
}

export function AdventurePage({
  session,
  isLoading,
  error,
  onChoose,
  onRetry,
}: AdventurePageProps) {
  const { scene } = session;

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader storyLabel={session.theme} />
      <main className="paper-texture">
        <div className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-8 sm:py-14 lg:py-16">
          <SceneHeader sceneNumber={scene.sceneNumber} />
          <article key={scene.sceneNumber} className="story-enter">
            <p className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
              {scene.sceneNumber === 1
                ? "O começo"
                : scene.sceneNumber === 5
                  ? "A decisão"
                  : "Sua história"}
            </p>
            <h1 className="mb-8 max-w-2xl font-display text-4xl font-semibold leading-[1.05] tracking-[-0.025em] text-foreground sm:text-5xl">
              {scene.title}
            </h1>
            <NarrativeContent narrative={scene.narrative} />
          </article>

          <section className="mt-10" aria-labelledby="suas-escolhas">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-terracotta" aria-hidden="true" />
              <h2
                id="suas-escolhas"
                className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground"
              >
                O que você faz?
              </h2>
            </div>
            <div className="grid gap-3">
              {scene.choices.map((choice, index) => (
                <ChoiceCard
                  key={choice.id}
                  choice={choice}
                  index={index}
                  disabled={isLoading}
                  onChoose={onChoose}
                />
              ))}
            </div>
          </section>

          <div className="mt-6 space-y-4">
            {isLoading ? <LoadingState sceneNumber={scene.sceneNumber + 1} /> : null}
            {error && !isLoading ? <ErrorState message={error} onRetry={onRetry} /> : null}
          </div>
        </div>
      </main>
    </div>
  );
}

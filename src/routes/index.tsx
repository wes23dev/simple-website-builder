import { createFileRoute } from "@tanstack/react-router";
import { AdventurePage } from "@/components/adventure/AdventurePage";
import { EndingPage } from "@/components/adventure/EndingPage";
import { HomePage } from "@/components/home/HomePage";
import { useAdventure } from "@/hooks/use-adventure";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Entrelinhas — Cada escolha escreve um novo caminho" },
      {
        name: "description",
        content:
          "Crie uma aventura original com IA, escolha seus caminhos e descubra um final moldado pelas suas decisões.",
      },
      { property: "og:title", content: "Entrelinhas — Histórias interativas com IA" },
      {
        property: "og:description",
        content:
          "Imagine um mundo, escolha seu caminho e viva uma história original em seis cenas.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const adventure = useAdventure();

  if (!adventure.session) {
    return (
      <HomePage
        onStart={adventure.start}
        isLoading={adventure.isLoading}
        {...(adventure.startError ? { error: adventure.startError } : {})}
      />
    );
  }

  if (adventure.session.scene.isEnding) {
    return (
      <EndingPage
        session={adventure.session}
        isLoading={adventure.isLoading}
        {...(adventure.startError ? { error: adventure.startError } : {})}
        onRestart={adventure.restart}
        onNewAdventure={adventure.newAdventure}
        onRetry={adventure.retry}
      />
    );
  }

  return (
    <AdventurePage
      session={adventure.session}
      isLoading={adventure.isLoading}
      {...(adventure.continueError ? { error: adventure.continueError } : {})}
      onChoose={adventure.choose}
      onRetry={adventure.retry}
    />
  );
}

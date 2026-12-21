import { z } from "zod";
import { sceneSchema, type ContinueInput, type Scene } from "./adventure-schema";

const sceneResponseSchema = z.object({ scene: sceneSchema });
const errorResponseSchema = z.object({ error: z.string() });

async function postScene(url: string, body: unknown): Promise<Scene> {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    throw new Error("A resposta do servidor não pôde ser lida.");
  }

  if (!response.ok) {
    const error = errorResponseSchema.safeParse(payload);
    throw new Error(
      error.success ? error.data.error : "Não foi possível continuar a aventura neste momento.",
    );
  }

  const parsed = sceneResponseSchema.safeParse(payload);
  if (!parsed.success) {
    throw new Error("A nova cena veio incompleta. Seu caminho foi preservado.");
  }

  return parsed.data.scene;
}

export function startAdventure(theme: string) {
  return postScene("/api/adventure/start", { theme });
}

export function continueAdventure(input: ContinueInput) {
  return postScene("/api/adventure/continue", input);
}

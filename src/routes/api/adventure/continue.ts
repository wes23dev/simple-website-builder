import { createFileRoute } from "@tanstack/react-router";
import { generateNextScene } from "@/lib/adventure-ai.server";
import { generationFailure, jsonError, readJsonBody } from "@/lib/adventure-http.server";
import { continueInputSchema } from "@/lib/adventure-schema";

export const Route = createFileRoute("/api/adventure/continue")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: unknown;
        try {
          body = await readJsonBody(request);
        } catch {
          return jsonError("Não foi possível ler o caminho percorrido até aqui.", 400);
        }

        const input = continueInputSchema.safeParse(body);
        if (!input.success) {
          return jsonError(
            "O caminho da aventura está inconsistente. Volte à cena atual e tente outra vez.",
            400,
          );
        }

        try {
          const scene = await generateNextScene(input.data);
          return Response.json({ scene }, { headers: { "Cache-Control": "no-store" } });
        } catch (error) {
          return generationFailure(error);
        }
      },
    },
  },
});

import { createFileRoute } from "@tanstack/react-router";
import { generateSceneIllustration } from "@/lib/adventure-ai.server";
import { jsonError, readJsonBody } from "@/lib/adventure-http.server";
import { illustrationInputSchema } from "@/lib/adventure-schema";

export const Route = createFileRoute("/api/adventure/illustration")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: unknown;
        try {
          body = await readJsonBody(request);
        } catch {
          return jsonError("Não foi possível ler esta cena.", 400);
        }
        const input = illustrationInputSchema.safeParse(body);
        if (!input.success) return jsonError("A cena precisa de contexto para ser ilustrada.", 400);
        try {
          return Response.json(await generateSceneIllustration(input.data), {
            headers: { "Cache-Control": "no-store" },
          });
        } catch {
          return jsonError(
            "A imagem não pôde ser criada. A vinheta simbólica permanece e você pode continuar lendo.",
            502,
          );
        }
      },
    },
  },
});

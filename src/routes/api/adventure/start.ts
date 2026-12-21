import { createFileRoute } from "@tanstack/react-router";
import { generateFirstScene } from "@/lib/adventure-ai.server";
import { generationFailure, jsonError, readJsonBody } from "@/lib/adventure-http.server";
import { startInputSchema } from "@/lib/adventure-schema";

export const Route = createFileRoute("/api/adventure/start")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: unknown;
        try {
          body = await readJsonBody(request);
        } catch {
          return jsonError("Envie um tema válido para começar sua aventura.", 400);
        }

        const input = startInputSchema.safeParse(body);
        if (!input.success) {
          return jsonError(input.error.issues[0]?.message ?? "Revise o tema da sua história.", 400);
        }

        try {
          const scene = await generateFirstScene(input.data.theme);
          return Response.json({ scene }, { headers: { "Cache-Control": "no-store" } });
        } catch (error) {
          return generationFailure(error);
        }
      },
    },
  },
});

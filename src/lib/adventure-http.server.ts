export async function readJsonBody(request: Request): Promise<unknown> {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 80_000) {
    throw new Error("PAYLOAD_TOO_LARGE");
  }

  return request.json();
}

export function jsonError(message: string, status: number) {
  return Response.json(
    { error: message },
    {
      status,
      headers: { "Cache-Control": "no-store" },
    },
  );
}

function createDiagnosticId() {
  return `adv-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function generationFailure(error: unknown) {
  const diagnosticId = createDiagnosticId();

  if (error instanceof Error) {
    const details: Record<string, unknown> = {
      diagnosticId,
      name: error.name,
      message: error.message.slice(0, 1_000),
      stack: error.stack?.split("\\n").slice(0, 8).join("\\n"),
    };

    // GatewayError exposes these useful, non-secret diagnostic fields.
    // Deliberately do not log remoteMessage, request headers, or API keys.
    const gatewayError = error as Error & {
      code?: unknown;
      status?: unknown;
      attemptCount?: unknown;
      retryAfter?: unknown;
    };

    for (const key of ["code", "status", "attemptCount", "retryAfter"] as const) {
      const value = gatewayError[key];
      if (typeof value === "string" || typeof value === "number") {
        details[key] = value;
      }
    }

    console.error("Falha na geração da aventura:", details);
  } else {
    console.error("Falha na geração da aventura:", {
      diagnosticId,
      name: "UnknownError",
      message: "erro desconhecido",
      errorType: typeof error,
    });
  }

  return Response.json(
    {
      error:
        "Não consegui escrever a próxima cena agora. Tente novamente quando estiver pronto.",
      diagnosticId,
    },
    {
      status: 502,
      headers: { "Cache-Control": "no-store" },
    },
  );
}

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

export function generationFailure(error: unknown) {
  if (error instanceof Error) {
    console.error("Falha na geração da aventura:", {
      name: error.name,
      message: error.message,
    });
  } else {
    console.error("Falha na geração da aventura:", {
      name: "UnknownError",
      message: "erro desconhecido",
    });
  }

  return jsonError(
    "Não consegui escrever a próxima cena agora. Tente novamente quando estiver pronto.",
    502,
  );
}

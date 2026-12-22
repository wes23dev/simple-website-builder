import { describe, expect, it } from "vitest";
import { narrativeParagraphs } from "@/lib/narrative-format";

describe("Organização da leitura sem alterar os acontecimentos", () => {
  it("mantém parágrafos e falas separados mesmo com uma só quebra de linha", () => {
    expect(
      narrativeParagraphs(
        "Lia chegou à estação.\r\n— Encontrei a carta — disse Bento.\n— Vamos investigar — respondeu Lia.",
      ),
    ).toEqual([
      "Lia chegou à estação.",
      "— Encontrei a carta — disse Bento.",
      "— Vamos investigar — respondeu Lia.",
    ]);
  });
  it("separa uma fala misturada na narração sem inventar interlocutor", () => {
    expect(narrativeParagraphs("Lia abriu a porta. — Quem está aí? — perguntou Lia.")).toEqual([
      "Lia abriu a porta.",
      "— Quem está aí? — perguntou Lia.",
    ]);
  });
  it("divide um bloco longo em frases completas sem remover fatos", () => {
    const text =
      "Lia encontrou a carta. Bento reconheceu o selo. A estação estava fechada. Ambos esperaram o guarda. Ele trouxe uma chave. O relógio marcou seis horas.";
    const paragraphs = narrativeParagraphs(text);
    expect(paragraphs).toHaveLength(2);
    expect(paragraphs.join(" ")).toBe(text);
  });
  it("preserva a atribuição dentro da mesma fala e não confunde um travessão explicativo", () => {
    expect(
      narrativeParagraphs(
        "— Eu sei — disse Lia — e vou ajudar.\nA chave — enferrujada — estava no chão.",
      ),
    ).toEqual(["— Eu sei — disse Lia — e vou ajudar.", "A chave — enferrujada — estava no chão."]);
  });
});

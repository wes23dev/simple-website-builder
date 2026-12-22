import { describe, expect, it } from "vitest";
import { continueInputSchema, sceneSchema, themeSchema, type Scene } from "@/lib/adventure-schema";

function makeScene(sceneNumber: number): Scene {
  const isEnding = sceneNumber === 6;
  return {
    sceneNumber,
    title: `Cena ${sceneNumber}`,
    narrative:
      "Uma narrativa suficientemente longa para atravessar a validação desta cena de teste.",
    continuitySummary: "O começo da jornada e tudo o que aconteceu até agora.",
    characters: ["Lia"],
    clues: ["Uma carta sem remetente"],
    choices: isEnding
      ? []
      : [
          {
            id: "choice_1",
            text: "Investigar a luz da estação.",
            impact: "Descobrir uma pista, mas chamar a atenção de alguém.",
          },
          {
            id: "choice_2",
            text: "Conversar com os moradores.",
            impact: "Ganhar a confiança dos moradores e ouvir um rumor.",
          },
          {
            id: "choice_3",
            text: "Seguir pela floresta.",
            impact: "Chegar a um local isolado e perder contato com o grupo.",
          },
        ],
    isEnding,
  };
}

describe("Validação da aventura", () => {
  it("aceita um tema válido e remove espaços desnecessários", () => {
    expect(themeSchema.parse("  Uma cidade misteriosa  ")).toBe("Uma cidade misteriosa");
  });

  it("impede tema vazio", () => {
    expect(themeSchema.safeParse("   ").success).toBe(false);
  });

  it("impede tema acima de 300 caracteres", () => {
    expect(themeSchema.safeParse("a".repeat(301)).success).toBe(false);
  });

  it("rejeita identificadores duplicados que tornariam a decisão ambígua", () => {
    const scene = makeScene(1);
    const first = scene.choices[0];
    if (!first) throw new Error("Fixture sem escolhas");
    scene.choices = [first, first, first];
    expect(sceneSchema.safeParse(scene).success).toBe(false);
  });

  it("valida as cinco cenas de decisão e o único encerramento", () => {
    for (let number = 1; number <= 6; number++) {
      expect(sceneSchema.safeParse(makeScene(number)).success).toBe(true);
      expect(makeScene(number).choices).toHaveLength(number === 6 ? 0 : 3);
    }
    expect(sceneSchema.safeParse({ ...makeScene(5), isEnding: true }).success).toBe(false);
  });

  it("exige exatamente três escolhas nas cenas comuns", () => {
    const scene = makeScene(1);
    scene.choices = scene.choices.slice(0, 2);
    expect(sceneSchema.safeParse(scene).success).toBe(false);
  });

  it("exige encerramento sem escolhas na sexta cena", () => {
    const ending = makeScene(6);
    expect(sceneSchema.safeParse(ending).success).toBe(true);
    ending.choices = makeScene(5).choices;
    expect(sceneSchema.safeParse(ending).success).toBe(false);
  });

  it("rejeita uma resposta de IA incompleta", () => {
    const incomplete = { ...makeScene(2), continuitySummary: "" };
    expect(sceneSchema.safeParse(incomplete).success).toBe(false);
  });

  it("rejeita uma escolha que não pertence à cena atual", () => {
    const input = {
      theme: "Uma cidade misteriosa",
      currentScene: makeScene(1),
      choiceId: "choice_inexistente",
      history: [],
    };
    expect(continueInputSchema.safeParse(input).success).toBe(false);
  });

  it("valida a ordem e o tamanho do histórico narrativo", () => {
    const input = {
      theme: "Uma cidade misteriosa",
      currentScene: makeScene(2),
      choiceId: "choice_1",
      history: [
        {
          sceneNumber: 2,
          choiceId: "choice_1",
          choiceText: "Investigar a luz da estação.",
          impact: "Descobrir uma pista, mas chamar a atenção de alguém.",
        },
      ],
    };
    expect(continueInputSchema.safeParse(input).success).toBe(false);
  });
});

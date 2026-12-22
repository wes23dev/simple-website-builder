import { describe, expect, it } from "vitest";
import { advanceAdventureSession, createAdventureSession } from "@/lib/adventure-state";
import type { Scene } from "@/lib/adventure-schema";

function makeScene(sceneNumber: number): Scene {
  const isEnding = sceneNumber === 6;
  return {
    sceneNumber,
    title: `Cena ${sceneNumber}`,
    narrative:
      "Uma narrativa suficientemente longa para atravessar a validação desta cena de teste.",
    continuitySummary: "Todos os acontecimentos acumulados até esta parte da aventura.",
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

describe("Estado da aventura", () => {
  it("inicia uma aventura na primeira cena com o tema válido", () => {
    const session = createAdventureSession("  Um vilarejo sem estrelas  ", makeScene(1));
    expect(session.theme).toBe("Um vilarejo sem estrelas");
    expect(session.scene.sceneNumber).toBe(1);
    expect(session.history).toEqual([]);
  });

  it("registra a escolha e avança corretamente entre as cenas", () => {
    const first = createAdventureSession("Um vilarejo sem estrelas", makeScene(1));
    const second = advanceAdventureSession(first, "choice_2", makeScene(2));
    expect(second.scene.sceneNumber).toBe(2);
    expect(second.history).toEqual([
      {
        sceneNumber: 1,
        choiceId: "choice_2",
        choiceText: "Conversar com os moradores.",
        impact: "Ganhar a confiança dos moradores e ouvir um rumor.",
      },
    ]);
  });

  it("preserva o histórico narrativo durante toda a jornada", () => {
    let session = createAdventureSession("Um vilarejo sem estrelas", makeScene(1));
    for (let sceneNumber = 2; sceneNumber <= 5; sceneNumber += 1) {
      session = advanceAdventureSession(session, "choice_1", makeScene(sceneNumber));
    }
    expect(session.history.map((record) => record.sceneNumber)).toEqual([1, 2, 3, 4]);
    expect(session.scene.sceneNumber).toBe(5);
  });

  it("gera o encerramento na sexta cena após a quinta escolha", () => {
    let session = createAdventureSession("Um vilarejo sem estrelas", makeScene(1));
    for (let sceneNumber = 2; sceneNumber <= 6; sceneNumber += 1) {
      session = advanceAdventureSession(session, "choice_3", makeScene(sceneNumber));
    }
    expect(session.scene.isEnding).toBe(true);
    expect(session.scene.choices).toHaveLength(0);
    expect(session.history).toHaveLength(5);
  });

  it("não permite avançar depois do encerramento", () => {
    let session = createAdventureSession("Um vilarejo sem estrelas", makeScene(1));
    for (let sceneNumber = 2; sceneNumber <= 6; sceneNumber += 1) {
      session = advanceAdventureSession(session, "choice_1", makeScene(sceneNumber));
    }
    expect(() => advanceAdventureSession(session, "choice_1", makeScene(6))).toThrow(
      "já chegou ao fim",
    );
  });

  it("preserva o estado anterior quando a próxima resposta é inválida", () => {
    const session = createAdventureSession("Um vilarejo sem estrelas", makeScene(1));
    const invalidScene = { ...makeScene(2), narrative: "" };
    expect(() => advanceAdventureSession(session, "choice_1", invalidScene)).toThrow();
    expect(session.scene.sceneNumber).toBe(1);
    expect(session.history).toEqual([]);
  });

  it("reinicia com o mesmo tema sem reutilizar o caminho anterior", () => {
    const original = createAdventureSession("Um vilarejo sem estrelas", makeScene(1));
    const advanced = advanceAdventureSession(original, "choice_1", makeScene(2));
    const restarted = createAdventureSession(advanced.theme, makeScene(1));
    expect(restarted.theme).toBe(original.theme);
    expect(restarted.history).toEqual([]);
  });

  it("inicia uma aventura independente com outro tema", () => {
    const restarted = createAdventureSession("Uma biblioteca impossível", makeScene(1));
    expect(restarted.theme).toBe("Uma biblioteca impossível");
    expect(restarted.scene.sceneNumber).toBe(1);
  });
});

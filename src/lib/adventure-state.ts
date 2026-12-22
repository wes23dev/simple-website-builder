import {
  sceneSchema,
  themeSchema,
  TOTAL_SCENES,
  type ChoiceRecord,
  type Scene,
} from "./adventure-schema";

export interface AdventureSession {
  theme: string;
  scene: Scene;
  history: ChoiceRecord[];
}

export function createAdventureSession(theme: string, firstScene: Scene): AdventureSession {
  const parsedTheme = themeSchema.parse(theme);
  const scene = sceneSchema.parse(firstScene);

  if (scene.sceneNumber !== 1 || scene.isEnding) {
    throw new Error("A aventura precisa começar na primeira cena.");
  }

  return { theme: parsedTheme, scene, history: [] };
}

export function advanceAdventureSession(
  session: AdventureSession,
  choiceId: string,
  nextScene: Scene,
): AdventureSession {
  const currentScene = session.scene;
  const parsedNextScene = sceneSchema.parse(nextScene);

  if (currentScene.isEnding || currentScene.sceneNumber >= TOTAL_SCENES) {
    throw new Error("Esta aventura já chegou ao fim.");
  }

  if (parsedNextScene.sceneNumber !== currentScene.sceneNumber + 1) {
    throw new Error("A próxima cena está fora de ordem.");
  }

  const selectedChoice = currentScene.choices.find((choice) => choice.id === choiceId);
  if (!selectedChoice) {
    throw new Error("A escolha não pertence à cena atual.");
  }

  const record: ChoiceRecord = {
    sceneNumber: currentScene.sceneNumber,
    choiceId: selectedChoice.id,
    choiceText: selectedChoice.text,
    impact: selectedChoice.impact,
  };

  return {
    ...session,
    scene: parsedNextScene,
    history: [...session.history, record],
  };
}

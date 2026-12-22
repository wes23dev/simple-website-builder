import { z } from "zod";

export const TOTAL_SCENES = 6;
export const MAX_THEME_LENGTH = 300;

export const themeSchema = z
  .string()
  .trim()
  .min(1, "Conte um pouco sobre a história que você quer viver.")
  .max(MAX_THEME_LENGTH, "Use no máximo 300 caracteres para descrever seu tema.");

export const choiceSchema = z.object({
  id: z.string().min(1).max(40),
  text: z.string().trim().min(3).max(240),
  impact: z.string().trim().min(8).max(320),
});

export const illustrationSchema = z.object({
  setting: z.enum(["forest", "village", "interior", "school", "city", "waterside"]),
  motif: z.enum(["letter", "key", "light", "flower", "mirror"]),
  caption: z.string().trim().min(8).max(240),
  presentCharacters: z.array(z.string().trim().min(1).max(180)).max(6),
});

export const illustrationInputSchema = z.object({
  sceneNumber: z.number().int().min(1).max(TOTAL_SCENES),
  title: z.string().trim().min(2).max(140),
  narrative: z.string().trim().min(40).max(7000),
  illustration: illustrationSchema.optional(),
});

export const sceneSchema = z
  .object({
    sceneNumber: z.number().int().min(1).max(TOTAL_SCENES),
    title: z.string().trim().min(2).max(140),
    narrative: z.string().trim().min(40).max(7000),
    continuitySummary: z.string().trim().min(10).max(7000),
    characters: z.array(z.string().trim().min(1).max(180)).max(24),
    clues: z.array(z.string().trim().min(1).max(240)).max(24),
    choices: z.array(choiceSchema),
    isEnding: z.boolean(),
    illustration: illustrationSchema.optional(),
  })
  .superRefine((scene, ctx) => {
    const shouldBeEnding = scene.sceneNumber === TOTAL_SCENES;

    if (scene.isEnding !== shouldBeEnding) {
      ctx.addIssue({
        code: "custom",
        path: ["isEnding"],
        message: "O encerramento deve acontecer somente na sexta cena.",
      });
    }

    if (new Set(scene.choices.map((choice) => choice.id)).size !== scene.choices.length) {
      ctx.addIssue({
        code: "custom",
        path: ["choices"],
        message: "Cada escolha deve ter um identificador diferente.",
      });
    }

    const expectedChoices = shouldBeEnding ? 0 : 3;
    if (scene.choices.length !== expectedChoices) {
      ctx.addIssue({
        code: "custom",
        path: ["choices"],
        message: `Esta cena deve ter exatamente ${expectedChoices} escolhas.`,
      });
    }
  });

export const choiceRecordSchema = z.object({
  sceneNumber: z
    .number()
    .int()
    .min(1)
    .max(TOTAL_SCENES - 1),
  choiceId: z.string().min(1).max(40),
  choiceText: z.string().trim().min(3).max(240),
  impact: z.string().trim().min(8).max(320),
});

export const startInputSchema = z.object({
  theme: themeSchema,
});

export const continueInputSchema = z
  .object({
    theme: themeSchema,
    currentScene: sceneSchema,
    choiceId: z.string().min(1).max(40),
    history: z.array(choiceRecordSchema).max(TOTAL_SCENES - 1),
  })
  .superRefine((input, ctx) => {
    const sceneNumber = input.currentScene.sceneNumber;

    if (sceneNumber >= TOTAL_SCENES || input.currentScene.isEnding) {
      ctx.addIssue({
        code: "custom",
        path: ["currentScene"],
        message: "Uma aventura encerrada não pode continuar.",
      });
    }

    if (!input.currentScene.choices.some((choice) => choice.id === input.choiceId)) {
      ctx.addIssue({
        code: "custom",
        path: ["choiceId"],
        message: "A escolha enviada não pertence à cena atual.",
      });
    }

    if (input.history.length !== sceneNumber - 1) {
      ctx.addIssue({
        code: "custom",
        path: ["history"],
        message: "O histórico não corresponde à cena atual.",
      });
    }

    input.history.forEach((record, index) => {
      if (record.sceneNumber !== index + 1) {
        ctx.addIssue({
          code: "custom",
          path: ["history", index, "sceneNumber"],
          message: "As escolhas devem estar na ordem das cenas.",
        });
      }
    });
  });

export type Choice = z.infer<typeof choiceSchema>;
export type Scene = z.infer<typeof sceneSchema>;
export type ChoiceRecord = z.infer<typeof choiceRecordSchema>;
export type StartInput = z.infer<typeof startInputSchema>;
export type ContinueInput = z.infer<typeof continueInputSchema>;

export type IllustrationInput = z.infer<typeof illustrationInputSchema>;

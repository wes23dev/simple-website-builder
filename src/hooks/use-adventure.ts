import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { continueAdventure, startAdventure } from "@/lib/adventure-api";
import {
  advanceAdventureSession,
  createAdventureSession,
  type AdventureSession,
} from "@/lib/adventure-state";
import type { ContinueInput } from "@/lib/adventure-schema";

interface ContinueVariables {
  input: ContinueInput;
  session: AdventureSession;
  choiceId: string;
}

export function useAdventure() {
  const [session, setSession] = useState<AdventureSession | null>(null);

  const startMutation = useMutation({
    mutationFn: startAdventure,
    onSuccess: (scene, theme) => {
      setSession(createAdventureSession(theme, scene));
    },
  });

  const continueMutation = useMutation({
    mutationFn: ({ input }: ContinueVariables) => continueAdventure(input),
    onSuccess: (scene, variables) => {
      setSession(advanceAdventureSession(variables.session, variables.choiceId, scene));
    },
  });

  const isLoading = startMutation.isPending || continueMutation.isPending;

  function start(theme: string) {
    if (isLoading) return;
    continueMutation.reset();
    startMutation.mutate(theme);
  }

  function choose(choiceId: string) {
    if (!session || session.scene.isEnding || isLoading) return;

    const input: ContinueInput = {
      theme: session.theme,
      currentScene: session.scene,
      choiceId,
      history: session.history,
    };
    startMutation.reset();
    continueMutation.mutate({ input, session, choiceId });
  }

  function retry() {
    if (isLoading) return;
    if (startMutation.isError && startMutation.variables) {
      startMutation.mutate(startMutation.variables);
    } else if (continueMutation.isError && continueMutation.variables) {
      continueMutation.mutate(continueMutation.variables);
    }
  }

  function restart() {
    if (session) start(session.theme);
  }

  function newAdventure() {
    startMutation.reset();
    continueMutation.reset();
    setSession(null);
  }

  return {
    session,
    isLoading,
    startError: startMutation.error?.message,
    continueError: continueMutation.error?.message,
    start,
    choose,
    retry,
    restart,
    newAdventure,
  };
}

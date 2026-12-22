import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import type { Scene } from "@/lib/adventure-schema";
import { Button } from "@/components/ui/button";

export function SceneIllustration({ scene }: { scene: Scene }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const generation = useMutation({
    mutationFn: async () => {
      const response = await fetch("/api/adventure/illustration", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sceneNumber: scene.sceneNumber,
          title: scene.title,
          narrative: scene.narrative,
          ...(scene.illustration ? { illustration: scene.illustration } : {}),
        }),
      });
      const data: unknown = await response.json();
      if (
        !response.ok ||
        !data ||
        typeof data !== "object" ||
        !("src" in data) ||
        typeof data.src !== "string" ||
        !data.src.startsWith("data:image/webp;base64,")
      ) {
        throw new Error(
          "A imagem não pôde ser criada. Você pode continuar com a vinheta simbólica.",
        );
      }
      return data.src;
    },
    retry: false,
  });
  const context = scene.illustration;
  const offset =
    scene.sceneNumber * 17 + ([...scene.title].reduce((n, c) => n + c.charCodeAt(0), 0) % 60);
  const caption =
    context?.caption ?? `Composição abstrata para o capítulo ${scene.sceneNumber}: ${scene.title}`;
  const showImage = Boolean(generation.data) && imageLoaded && !imageFailed;
  return (
    <figure
      className="scene-illustration story-image-enter"
      aria-label={`Ilustração da cena ${scene.sceneNumber}`}
    >
      <div className="scene-art-frame">
        {!showImage ? (
          <svg
            viewBox="0 0 720 280"
            role="img"
            aria-label={`Vinheta simbólica: ${caption}`}
            className="scene-symbolic-art"
          >
            <rect width="720" height="280" fill="var(--secondary)" />
            <circle
              cx={530 - offset}
              cy="76"
              r={38 + scene.sceneNumber * 3}
              fill="var(--background)"
            />
            <path
              d={`M0 220 Q${130 + offset} 115 350 210 T720 176 V280 H0Z`}
              fill="var(--accent)"
              opacity=".28"
            />
            <g fill="none" stroke="var(--primary)" strokeWidth="2" opacity=".55">
              {context?.setting === "forest"
                ? [100, 190, 530, 640].map((x) => (
                    <g key={x} transform={`translate(${x} 30)`}>
                      <path d="M0 180V35M-35 100 0 35 35 100M-45 140 0 65 45 140" />
                    </g>
                  ))
                : null}
              {context && ["village", "school", "city"].includes(context.setting)
                ? [65, 160, 515, 610].map((x, i) => (
                    <g key={x}>
                      <path
                        d={`M${x} 210V${110 + i * 12}l40 -35 40 35V210M${x + 25} 210v-40h30v40`}
                      />
                      <path d={`M${x + 24} 135h12v15h-12zM${x + 48} 135h12v15h-12z`} />
                    </g>
                  ))
                : null}
              {context?.setting === "interior" ? (
                <path d="M70 220V40H650V220M95 65H190V155H95ZM540 65H625V155H540ZM80 235H640" />
              ) : null}
              {context?.setting === "waterside" ? (
                <path d="M30 205Q110 185 190 205T350 205T510 205T690 205M50 225Q130 205 210 225T370 225T530 225T690 225" />
              ) : null}
            </g>
            <g
              transform={`translate(${320 + offset / 3} 105)`}
              stroke="var(--terracotta)"
              strokeWidth="2.5"
              fill="var(--card)"
            >
              {context?.motif === "letter" ? (
                <g transform={`rotate(${scene.sceneNumber * 3 - 12})`}>
                  <rect x="-50" y="-18" width="100" height="64" rx="3" />
                  <path d="m-50 -18 50 36 50 -36M-50 46l35 -26M50 46 15 20" fill="none" />
                </g>
              ) : null}
              {context?.motif === "key" ? (
                <g transform={`rotate(${scene.sceneNumber * 8})`}>
                  <circle cx="-20" cy="0" r="21" />
                  <path d="M1 0H65v15M48 0v12" fill="none" />
                </g>
              ) : null}
              {context?.motif === "mirror" ? (
                <g>
                  <ellipse rx="30" ry="44" />
                  <path d="M-18 44h36M-15 -20 15 10" fill="none" />
                </g>
              ) : null}
              {context?.motif === "flower" ? (
                <g>
                  <path d="M0 0v65M0 40q-35 -25 -25 0M0 50q35 -25 25 0" fill="none" />
                  {[0, 60, 120, 180, 240, 300].map((angle) => (
                    <ellipse
                      key={angle}
                      cx="0"
                      cy="-15"
                      rx="9"
                      ry="17"
                      transform={`rotate(${angle})`}
                    />
                  ))}
                  <circle r="8" fill="var(--terracotta)" />
                </g>
              ) : null}
              {!context || context.motif === "light" ? (
                <path d={`M0 -40 12 -8 46 0 12 12 0 45 -12 12 -46 0 -12 -8Z`} />
              ) : null}
            </g>
            <g fill="var(--primary)" opacity=".65">
              {(context?.presentCharacters ?? []).map((name, i) => (
                <g key={`${name}-${i}`} transform={`translate(${270 + i * 35 + offset / 2} 221)`}>
                  <circle cy="-10" r="6" />
                  <path d="M-9 23v-19q9 -11 18 0v19Z" />
                </g>
              ))}
            </g>
          </svg>
        ) : null}
        {generation.data && !imageFailed ? (
          <img
            src={generation.data}
            alt={caption}
            width={1536}
            height={1024}
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageFailed(true)}
            className={`scene-generated-art ${showImage ? "story-image-enter" : "scene-image-pending"}`}
          />
        ) : null}
      </div>
      <figcaption className="mt-3 font-sans text-xs leading-5 text-muted-foreground">
        <span className="font-semibold">
          {showImage
            ? "Ilustração criada por IA"
            : "Vinheta simbólica · não é uma imagem gerada por IA"}
        </span>
        <span className="mt-1 block">{caption}</span>
        {context && context.presentCharacters.length > 0 ? (
          <span className="mt-1 block">Nesta cena: {context.presentCharacters.join(", ")}.</span>
        ) : null}
      </figcaption>
      {!generation.data ? (
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1">
          <Button
            type="button"
            variant="ghost"
            className="min-h-11 px-2 text-xs text-primary"
            disabled={generation.isPending}
            onClick={() => generation.mutate()}
          >
            {generation.isPending
              ? "Criando a ilustração…"
              : generation.isError
                ? "Tentar ilustrar novamente"
                : "Ilustrar esta cena com IA"}
          </Button>
          <span className="text-xs text-muted-foreground">
            Opcional · consome créditos · você pode continuar lendo
          </span>
        </div>
      ) : null}
      <p role="status" className="text-xs leading-5 text-muted-foreground">
        {generation.isError
          ? generation.error.message
          : imageFailed
            ? "Não foi possível exibir a imagem. A vinheta simbólica permanece."
            : ""}
      </p>
    </figure>
  );
}

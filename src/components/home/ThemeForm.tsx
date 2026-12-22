import { useRef, useState, type FormEvent } from "react";
import { ArrowRight, LoaderCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { MAX_THEME_LENGTH, themeSchema } from "@/lib/adventure-schema";

export const THEME_INPUT_ID = "tema-da-historia";

const suggestions = [
  "Um internato de elite, um romance inesperado e muitos segredos",
  "Dois garotos de mundos diferentes se apaixonam enquanto investigam um segredo da escola",
  "Um vilarejo onde as estrelas desapareceram",
  "Duas pessoas que se aproximam durante uma viagem de verão",
  "Uma biblioteca onde os livros mudam de história",
];

interface ThemeFormProps {
  onStart: (theme: string) => void;
  isLoading: boolean;
  error?: string;
}

export function ThemeForm({ onStart, isLoading, error }: ThemeFormProps) {
  const [theme, setTheme] = useState("");
  const [validationError, setValidationError] = useState("");
  const inputRef = useRef<HTMLTextAreaElement>(null);

  function chooseSuggestion(suggestion: string) {
    setTheme(suggestion);
    setValidationError("");
    inputRef.current?.focus();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isLoading) return;

    const result = themeSchema.safeParse(theme);
    if (!result.success) {
      setValidationError(
        result.error.issues[0]?.message ?? "Dá uma olhada no tema da sua história.",
      );
      inputRef.current?.focus();
      return;
    }

    setValidationError("");
    onStart(result.data);
  }

  return (
    <div className="mt-8" id="comecar">
      <form
        onSubmit={handleSubmit}
        className="rounded-3xl border border-border bg-card/90 p-4 shadow-[0_18px_60px_-35px_var(--shadow-story)] sm:p-5"
        noValidate
      >
        <label
          htmlFor={THEME_INPUT_ID}
          className="mb-3 block font-sans text-sm font-semibold text-foreground"
        >
          Qual história tá na sua cabeça?
        </label>
        <Textarea
          ref={inputRef}
          id={THEME_INPUT_ID}
          value={theme}
          onChange={(event) => {
            setTheme(event.target.value);
            if (validationError) setValidationError("");
          }}
          maxLength={MAX_THEME_LENGTH}
          rows={3}
          disabled={isLoading}
          aria-describedby="theme-help theme-error"
          aria-invalid={Boolean(validationError)}
          placeholder="Pode ser um romance, um mistério, uma aventura..."
          className="min-h-24 resize-none border-0 bg-secondary/45 px-4 py-3 font-sans text-base leading-relaxed shadow-none placeholder:text-muted-foreground/75 focus-visible:ring-2 focus-visible:ring-primary/35"
        />
        <div className="mt-2 flex items-start justify-between gap-3 px-1 text-xs">
          <p id="theme-help" className="text-muted-foreground">
            Não precisa escrever muito. Uma ideia já basta.
          </p>
          <span
            className="shrink-0 tabular-nums text-muted-foreground"
            aria-label={`${theme.length} de 300 caracteres`}
          >
            {theme.length}/300
          </span>
        </div>
        <p
          id="theme-error"
          className="min-h-5 px-1 pt-1 text-sm text-destructive"
          aria-live="polite"
        >
          {validationError}
        </p>
        {error ? (
          <p
            className="mb-3 rounded-2xl bg-destructive/10 px-4 py-3 text-sm leading-relaxed text-destructive"
            role="alert"
          >
            {error}
          </p>
        ) : null}
        <Button
          type="submit"
          size="lg"
          disabled={isLoading}
          className="h-13 w-full rounded-full px-6 font-sans text-sm font-semibold shadow-[0_10px_25px_-15px_var(--primary)]"
        >
          {isLoading ? (
            <>
              <LoaderCircle className="animate-spin" aria-hidden="true" />
              Criando sua história...
            </>
          ) : (
            <>
              Criar minha história
              <ArrowRight aria-hidden="true" />
            </>
          )}
        </Button>
      </form>

      <div className="mt-5">
        <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
          <Sparkles className="size-3.5 text-terracotta" aria-hidden="true" />
          Sem ideia? Comece por aqui
        </p>
        <div className="flex flex-wrap gap-2">
          {suggestions.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              disabled={isLoading}
              onClick={() => chooseSuggestion(suggestion)}
              className="min-h-11 rounded-full border border-border bg-background px-3.5 py-2 text-left font-sans text-xs leading-5 text-muted-foreground transition-colors hover:border-primary/45 hover:bg-secondary/55 hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

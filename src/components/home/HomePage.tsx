import { BookOpen, GitBranch, Leaf, WandSparkles } from "lucide-react";
import heroImage from "@/assets/paisagem-entrelinhas.png.asset.json";
import { SiteHeader } from "@/components/SiteHeader";
import { ThemeForm, THEME_INPUT_ID } from "./ThemeForm";

interface HomePageProps {
  onStart: (theme: string) => void;
  isLoading: boolean;
  error?: string;
}

const steps = [
  {
    icon: WandSparkles,
    number: "01",
    title: "Imagine um mundo",
    text: "Dê uma ideia inicial e veja ela ganhar personagens, pistas e possibilidades.",
  },
  {
    icon: GitBranch,
    number: "02",
    title: "Escolha seu caminho",
    text: "A cada cena, três decisões colocam a história em uma direção diferente.",
  },
  {
    icon: BookOpen,
    number: "03",
    title: "Descubra seu final",
    text: "Em seis cenas, suas escolhas se encontram em um desfecho só seu.",
  },
];

export function HomePage({ onStart, isLoading, error }: HomePageProps) {
  function focusTheme() {
    document.getElementById(THEME_INPUT_ID)?.focus({ preventScroll: true });
    document.getElementById("comecar")?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  return (
    <div className="min-h-screen overflow-hidden bg-background">
      <SiteHeader onStart={focusTheme} />
      <main>
        <section className="relative mx-auto grid w-full max-w-7xl gap-12 px-5 pb-16 pt-10 sm:px-8 lg:grid-cols-[1.04fr_0.96fr] lg:items-center lg:gap-16 lg:px-12 lg:pb-20 lg:pt-14">
          <div className="relative z-10 max-w-2xl">
            <div className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              <Leaf className="size-4" aria-hidden="true" />
              Histórias que você ajuda a escrever
            </div>
            <h1 className="max-w-xl font-display text-[3.25rem] font-medium leading-[0.94] tracking-[-0.045em] text-foreground sm:text-6xl lg:text-[4.6rem]">
              Existem histórias que <em className="font-normal text-primary">esperam</em> para ser
              descobertas.
            </h1>
            <p className="mt-6 max-w-lg font-sans text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              Imagine um mundo. Escolha seu caminho. Descubra até onde sua história pode chegar.
            </p>
            <ThemeForm onStart={onStart} isLoading={isLoading} {...(error ? { error } : {})} />
          </div>

          <div className="relative mx-auto w-full max-w-[520px] lg:mx-0 lg:justify-self-end">
            <div
              className="absolute -inset-3 rotate-2 rounded-[2.4rem] border border-primary/25"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-[2rem] bg-secondary shadow-[0_35px_80px_-40px_var(--shadow-story)]">
              <img
                src={heroImage.url}
                alt="Paisagem fantástica com casas de campo, floresta e um caminho que atravessa as colinas ao entardecer"
                className="aspect-[4/5] h-full w-full object-cover"
                width={1152}
                height={1440}
                fetchPriority="high"
              />
              <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-foreground/65 to-transparent px-7 pb-7 pt-24">
                <p className="max-w-xs font-display text-2xl italic leading-tight text-background">
                  “Toda grande aventura começa com um pequeno sim.”
                </p>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-4 rounded-2xl border border-border bg-card px-5 py-4 shadow-[0_16px_35px_-22px_var(--shadow-story)] sm:-left-8">
              <p className="font-display text-3xl font-semibold leading-none text-terracotta">
                6 cenas
              </p>
              <p className="mt-1 text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">
                Finais que você constrói
              </p>
            </div>
          </div>
        </section>

        <section
          className="border-y border-border/70 bg-secondary/35"
          aria-labelledby="como-funciona"
        >
          <div className="mx-auto grid w-full max-w-7xl gap-8 px-5 py-12 sm:px-8 md:grid-cols-3 lg:px-12 lg:py-14">
            <h2 id="como-funciona" className="sr-only">
              Como funciona
            </h2>
            {steps.map((step) => (
              <article key={step.number} className="grid grid-cols-[auto_1fr] gap-4 md:grid-cols-1">
                <div className="flex items-center gap-3">
                  <step.icon className="size-5 text-terracotta" aria-hidden="true" />
                  <span className="text-xs font-semibold tracking-[0.14em] text-muted-foreground">
                    {step.number}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-2xl font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
                    {step.text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <footer className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-5 py-7 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <p>Entrelinhas · Cada escolha escreve um novo caminho.</p>
        <p>Histórias originais criadas com inteligência artificial.</p>
      </footer>
    </div>
  );
}

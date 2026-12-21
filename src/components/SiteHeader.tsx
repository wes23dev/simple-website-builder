import { ArrowUpRight } from "lucide-react";
import { Brand } from "./Brand";
import { Button } from "@/components/ui/button";

interface SiteHeaderProps {
  onStart?: () => void;
  storyLabel?: string;
}

export function SiteHeader({ onStart, storyLabel }: SiteHeaderProps) {
  return (
    <header className="relative z-20 border-b border-border/70 bg-background/90">
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <Brand compact />
        {storyLabel ? (
          <p className="max-w-[55%] truncate font-sans text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground sm:text-sm">
            {storyLabel}
          </p>
        ) : (
          <div className="flex items-center gap-5">
            <span className="hidden text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground md:block">
              Sem cadastro · Só sua imaginação
            </span>
            <Button
              type="button"
              variant="ghost"
              className="min-h-11 rounded-full px-3 text-sm font-semibold text-primary hover:bg-secondary/60 sm:px-5"
              onClick={onStart}
            >
              Começar aventura
              <ArrowUpRight aria-hidden="true" />
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}

import { cn } from "@/lib/utils";

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={cn("size-9", className)} viewBox="0 0 40 40" fill="none">
      <path
        d="M8 9.5c5.2-.7 9.2.4 12 3.2 2.8-2.8 6.8-3.9 12-3.2v21c-5.2-.7-9.2.4-12 3.2-2.8-2.8-6.8-3.9-12-3.2v-21Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M20 12.7v21" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M24.5 5.5c.2 3.3 2 5.2 5.5 5.8-3.5.6-5.3 2.5-5.5 5.8-.3-3.3-2.1-5.2-5.5-5.8 3.4-.6 5.2-2.5 5.5-5.8Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-2.5 text-primary" aria-label="Entrelinhas">
      <BrandMark className={compact ? "size-8" : "size-9"} />
      <span className="font-display text-[1.75rem] font-semibold leading-none tracking-[-0.03em] text-foreground">
        Entrelinhas
      </span>
    </div>
  );
}

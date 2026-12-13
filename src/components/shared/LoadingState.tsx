import { cn } from "@/lib/utils";

export function LoadingState({
  label = "Φόρτωση...",
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3 py-16 text-mist/70",
        className,
      )}
      role="status"
      aria-live="polite"
    >
      <span className="h-10 w-10 animate-spin rounded-full border-2 border-gold/40 border-t-brand" />
      <p className="text-sm">{label}</p>
    </div>
  );
}

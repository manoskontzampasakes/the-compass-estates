import { cn } from "@/lib/utils";

export function EmptyState({
  title,
  description,
  className,
}: {
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-xl border border-dashed border-charcoal/15 bg-surface px-6 py-16 text-center",
        className,
      )}
    >
      <h3 className="text-lg font-semibold text-charcoal">{title}</h3>
      {description ? (
        <p className="mt-2 text-sm text-muted max-w-md mx-auto">{description}</p>
      ) : null}
    </div>
  );
}

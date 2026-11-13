import { cn } from "@/lib/utils";

/** iOS-style segmented control used to switch between sub-sections of a page. */
export function Segmented<T extends string>({
  value,
  onChange,
  options,
  className,
}: {
  value: T;
  onChange: (value: T) => void;
  options: ReadonlyArray<{ id: T; label: string }>;
  className?: string;
}) {
  return (
    <div role="tablist" className={cn("glass flex gap-1 rounded-full p-1", className)}>
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          role="tab"
          aria-selected={value === o.id}
          onClick={() => onChange(o.id)}
          className={cn(
            "flex-1 rounded-full px-3 py-2 text-sm font-medium whitespace-nowrap text-muted-foreground transition-all",
            value === o.id && "bg-primary text-primary-foreground shadow-soft",
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export const selectClass =
  "h-11 w-full appearance-none rounded-xl border border-input bg-transparent px-3 text-sm text-foreground focus:outline-none focus-visible:ring-1 focus-visible:ring-ring [&>option]:bg-background";

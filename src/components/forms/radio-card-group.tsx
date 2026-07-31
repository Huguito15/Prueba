import { cn } from "@/lib/utils";

export function RadioCardGroup({
  name,
  options,
  value,
  onChange,
  columns = 2,
}: {
  name: string;
  options: readonly { value: string; label: string }[];
  value: string | undefined;
  onChange: (value: string) => void;
  columns?: 1 | 2 | 3;
}) {
  return (
    <div
      role="radiogroup"
      className={cn(
        "grid gap-3",
        columns === 1 && "grid-cols-1",
        columns === 2 && "grid-cols-1 sm:grid-cols-2",
        columns === 3 && "grid-cols-1 sm:grid-cols-3"
      )}
    >
      {options.map((option) => {
        const checked = value === option.value;
        return (
          <label
            key={option.value}
            className={cn(
              "flex min-h-11 cursor-pointer items-center gap-3 rounded-sm border px-4 py-3 text-sm transition-colors",
              checked
                ? "border-foreground bg-surface font-medium"
                : "border-border hover:border-stone"
            )}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={checked}
              onChange={() => onChange(option.value)}
              className="h-4 w-4 accent-terracotta-deep"
            />
            {option.label}
          </label>
        );
      })}
    </div>
  );
}

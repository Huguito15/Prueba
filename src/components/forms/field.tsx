import { cn } from "@/lib/utils";

export function Field({
  label,
  htmlFor,
  error,
  hint,
  required,
  className,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  hint?: string;
  required?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const errorId = `${htmlFor}-error`;
  const hintId = `${htmlFor}-hint`;
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={htmlFor} className="text-sm font-medium text-foreground">
        {label}
        {required ? <span aria-hidden className="text-terracotta-deep"> *</span> : null}
        {!required && !hint ? (
          <span className="ml-1 text-xs font-normal text-text-muted">(opcional)</span>
        ) : null}
      </label>
      {hint ? (
        <p id={hintId} className="text-xs text-text-muted">
          {hint}
        </p>
      ) : null}
      {children}
      {error ? (
        <p id={errorId} role="alert" className="text-xs text-terracotta-deep">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export const inputClasses =
  "min-h-11 w-full rounded-sm border border-border bg-background px-3 text-sm text-foreground placeholder:text-text-muted focus:border-foreground";

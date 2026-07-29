export function BarChart({
  data,
  valueLabel,
}: {
  data: { label: string; value: number }[];
  valueLabel?: (value: number) => string;
}) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div className="flex flex-col gap-2">
      {data.map((d) => (
        <div key={d.label} className="flex items-center gap-3 text-sm">
          <span className="w-32 shrink-0 text-text-muted">{d.label}</span>
          <div className="h-3 flex-1 overflow-hidden rounded-full bg-border">
            <div
              className="h-full rounded-full bg-terracotta-deep"
              style={{ width: `${(d.value / max) * 100}%` }}
            />
          </div>
          <span className="w-16 shrink-0 text-right font-medium">
            {valueLabel ? valueLabel(d.value) : d.value}
          </span>
        </div>
      ))}
    </div>
  );
}

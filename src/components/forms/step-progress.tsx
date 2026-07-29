"use client";

import * as Progress from "@radix-ui/react-progress";

export function StepProgress({
  current,
  total,
  label,
}: {
  current: number;
  total: number;
  label: string;
}) {
  const percent = Math.round((current / total) * 100);
  return (
    <div className="mb-8">
      <div className="mb-2 flex items-center justify-between text-xs text-text-muted">
        <span>{label}</span>
        <span>{percent}%</span>
      </div>
      <Progress.Root
        value={percent}
        className="h-1.5 w-full overflow-hidden rounded-full bg-border"
      >
        <Progress.Indicator
          style={{ transform: `translateX(-${100 - percent}%)` }}
          className="h-full w-full bg-terracotta-deep transition-transform duration-300"
        />
      </Progress.Root>
    </div>
  );
}

"use client";

import { useCountdown } from "@/hooks/useCountdown";
import { cn } from "@/lib/utils";

interface CountdownTimerProps {
  targetDate: Date;
  className?: string;
}

function FlipDigit({ value, label }: { value: number; label: string }) {
  const display = String(value).padStart(2, "0");

  return (
    <div className="flex flex-col items-center">
      <div className="relative bg-surface border border-border rounded-lg px-3 py-2 min-w-[52px] overflow-hidden">
        <span
          key={display}
          className="block text-2xl font-bold text-gold text-center font-[family-name:var(--font-space-grotesk)] animate-flip-in"
        >
          {display}
        </span>
      </div>
      <span className="text-[10px] text-muted uppercase tracking-widest mt-1">
        {label}
      </span>
    </div>
  );
}

export function CountdownTimer({ targetDate, className }: CountdownTimerProps) {
  const { days, hours, minutes, seconds } = useCountdown(targetDate);

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <FlipDigit value={days} label="Days" />
      <span className="text-gold text-xl font-bold mt-[-16px]">:</span>
      <FlipDigit value={hours} label="Hours" />
      <span className="text-gold text-xl font-bold mt-[-16px]">:</span>
      <FlipDigit value={minutes} label="Min" />
      <span className="text-gold text-xl font-bold mt-[-16px]">:</span>
      <FlipDigit value={seconds} label="Sec" />
    </div>
  );
}

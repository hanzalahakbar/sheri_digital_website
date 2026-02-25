"use client";

import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

interface QuantitySelectorProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  className?: string;
}

export function QuantitySelector({
  value,
  onChange,
  min = 1,
  max = 99,
  className,
}: QuantitySelectorProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center border border-border rounded-xl overflow-hidden",
        className
      )}
    >
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        className="px-3 py-2 bg-surface hover:bg-elevated transition-colors disabled:opacity-30 cursor-pointer"
      >
        <Minus size={16} />
      </button>
      <span className="px-4 py-2 text-sm font-medium min-w-[48px] text-center bg-surface">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        className="px-3 py-2 bg-surface hover:bg-elevated transition-colors disabled:opacity-30 cursor-pointer"
      >
        <Plus size={16} />
      </button>
    </div>
  );
}

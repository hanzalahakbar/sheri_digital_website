import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function GlassCard({ children, className, hover = false }: GlassCardProps) {
  return (
    <div
      className={cn(
        "bg-surface border border-border rounded-2xl backdrop-blur-xl",
        hover && "transition-all duration-300 hover:border-gold/30 hover:scale-[1.02]",
        className
      )}
    >
      {children}
    </div>
  );
}

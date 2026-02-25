import { cn } from "@/lib/utils";

type BadgeVariant = "hot" | "sale" | "discount" | "stock" | "outOfStock";

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

const variants: Record<BadgeVariant, string> = {
  hot: "bg-red text-white",
  sale: "bg-gold text-black",
  discount: "bg-gold/20 text-gold border border-gold/30",
  stock: "bg-green/20 text-green",
  outOfStock: "bg-red/20 text-red",
};

export function Badge({ variant = "hot", children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

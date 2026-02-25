"use client";

import { cn } from "@/lib/utils";
import { type ButtonHTMLAttributes, type HTMLAttributes, forwardRef } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  as?: "button" | "span";
}

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-gold text-black font-bold hover:bg-gold-dark hover:gold-glow transition-all",
  secondary:
    "bg-white/10 text-white border border-white/10 hover:bg-white/15 transition-all",
  ghost:
    "bg-transparent text-white hover:bg-white/5 transition-all",
  danger:
    "bg-red/10 text-red border border-red/20 hover:bg-red/20 transition-all",
};

const sizes: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-sm rounded-lg",
  md: "px-5 py-2.5 text-sm rounded-xl",
  lg: "px-7 py-3 text-base rounded-xl",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", as, ...props }, ref) => {
    const classes = cn(
      "inline-flex items-center justify-center gap-2 font-medium cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
      variants[variant],
      sizes[size],
      className
    );

    if (as === "span") {
      const { type, disabled, form, formAction, ...spanProps } = props as Record<string, unknown>;
      return <span className={classes} {...(spanProps as HTMLAttributes<HTMLSpanElement>)} />;
    }

    return (
      <button
        ref={ref}
        className={classes}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
export { Button };

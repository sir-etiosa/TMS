import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

const base =
  "inline-flex items-center justify-center gap-2 rounded-lg " +
  "text-sm font-semibold transition-colors " +
  "disabled:opacity-60 disabled:cursor-not-allowed";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-white hover:bg-accent-strong px-4 py-2.5",
  secondary:
    "bg-transparent text-text-muted hover:text-text px-4 py-2.5 " +
    "border border-border",
};

export function Button(props: ButtonProps) {
  const { variant = "primary", className = "", ...rest } = props;
  const classes = [base, variants[variant], className].join(" ");

  return <button className={classes} {...rest} />;
}

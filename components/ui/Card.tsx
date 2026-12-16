import type { HTMLAttributes } from "react";

export function Card(props: HTMLAttributes<HTMLDivElement>) {
  const { className = "", ...rest } = props;
  const classes = ["rounded-xl border border-border bg-card", className].join(" ");
  return <div className={classes} {...rest} />;
}

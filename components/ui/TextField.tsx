import type { InputHTMLAttributes } from "react";

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

const inputClasses =
  "h-10 rounded-lg border border-border bg-surface px-3 " +
  "text-sm text-text outline-none " +
  "focus:border-accent focus:ring-2 focus:ring-accent-soft";

export function TextField(props: TextFieldProps) {
  const { label, id, className = "", ...rest } = props;
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={inputId} className="text-xs font-medium text-text-muted">
        {label}
      </label>
      <input id={inputId} className={[inputClasses, className].join(" ")} {...rest} />
    </div>
  );
}

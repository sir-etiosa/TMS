"use client";

import { useState } from "react";
import type { InputHTMLAttributes } from "react";

type PasswordFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  label: string;
};

const inputClasses =
  "h-10 w-full rounded-lg border border-border bg-surface px-3 pr-12 " +
  "text-sm text-text outline-none " +
  "focus:border-accent focus:ring-2 focus:ring-accent-soft";

export function PasswordField(props: PasswordFieldProps) {
  const { label, id, className = "", ...rest } = props;
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, "-");
  const [visible, setVisible] = useState(false);

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={inputId} className="text-xs font-medium text-text-muted">
        {label}
      </label>
      <div className="relative">
        <input
          id={inputId}
          type={visible ? "text" : "password"}
          className={[inputClasses, className].join(" ")}
          {...rest}
        />
        <button
          type="button"
          onClick={() => setVisible((prev) => !prev)}
          className="absolute inset-y-0 right-0 px-3 text-xs font-semibold text-text-muted hover:text-text"
        >
          {visible ? "Hide" : "Show"}
        </button>
      </div>
    </div>
  );
}

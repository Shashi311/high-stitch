"use client";

import { InputHTMLAttributes, forwardRef } from "react";

const INPUT_CLASS =
  "w-full h-[60px] rounded-[10px] border border-[var(--auth-input-border)] bg-white px-4 auth-subtext outline-none focus:border-[var(--auth-primary)] transition-colors";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, error, id, className = "", ...props },
  ref
) {
  const inputId = id ?? `input-${label.replace(/\s/g, "-").toLowerCase()}`;
  return (
    <div className="w-full">
      <label
        htmlFor={inputId}
        className="block uppercase input-label-text mb-4 text-[#374151]"
      >
        {label}
      </label>
      <input
        ref={ref}
        id={inputId}
        className={`${INPUT_CLASS} ${className}`}
        aria-invalid={!!error}
        aria-describedby={error ? `${inputId}-error` : undefined}
        {...props}
      />
      {error && (
        <p id={`${inputId}-error`} className="mt-1 auth-subtext text-red-600">
          {error}
        </p>
      )}
    </div>
  );
});

export default Input;

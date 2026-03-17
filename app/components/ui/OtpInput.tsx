"use client";

import {
  useRef,
  useCallback,
  KeyboardEvent,
  ClipboardEvent,
  InputHTMLAttributes,
} from "react";

const BOX_CLASS =
  "w-[62px] h-[60px] rounded-[10px] border border-[var(--auth-input-border)] bg-white text-center auth-subtext text-lg outline-none focus:border-[var(--auth-primary)] transition-colors";

const DEFAULT_LENGTH = 6;

export interface OtpInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "onChange"> {
  length?: number;
  value: string;
  onChange: (value: string) => void;
}

export default function OtpInput({
  length = DEFAULT_LENGTH,
  value,
  onChange,
  ...rest
}: OtpInputProps) {
  const digits = value.split("").concat(Array(length).fill("")).slice(0, length);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const setDigit = useCallback(
    (index: number, char: string) => {
      const next = digits.slice();
      next[index] = char;
      const joined = next.join("").slice(0, length);
      onChange(joined);
    },
    [digits, length, onChange]
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLInputElement>, index: number) => {
      if (e.key === "Backspace" && !digits[index] && index > 0) {
        inputRefs.current[index - 1]?.focus();
        setDigit(index - 1, "");
      }
    },
    [digits, setDigit]
  );

  const handlePaste = useCallback(
    (e: ClipboardEvent<HTMLInputElement>) => {
      e.preventDefault();
      const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, length);
      if (!pasted) return;
      const next = digits.slice();
      pasted.split("").forEach((char, i) => {
        if (i < length) next[i] = char;
      });
      onChange(next.join(""));
      const focusIdx = Math.min(pasted.length, length) - 1;
      inputRefs.current[focusIdx]?.focus();
    },
    [digits, length, onChange]
  );

  return (
    <div className="flex gap-5 justify-center flex-wrap" role="group" aria-label="Verification code">
      {digits.map((d, i) => (
        <input
          key={i}
          ref={(el) => {
            inputRefs.current[i] = el;
          }}
          type="text"
          inputMode="numeric"
          maxLength={1}
          autoComplete="one-time-code"
          value={d}
          className={BOX_CLASS}
          onChange={(e) => {
            const v = e.target.value.replace(/\D/g, "").slice(0, 1);
            setDigit(i, v);
            if (v && i < length - 1) inputRefs.current[i + 1]?.focus();
          }}
          onKeyDown={(e) => handleKeyDown(e, i)}
          onPaste={handlePaste}
          aria-label={`Digit ${i + 1}`}
          {...rest}
        />
      ))}
    </div>
  );
}

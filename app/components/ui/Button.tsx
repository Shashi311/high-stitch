"use client";

import { ButtonHTMLAttributes, ReactNode } from "react";

const BUTTON_CLASS =
  "w-full h-[60px] rounded-[30px] bg-[var(--auth-primary)] text-[#F6F5F1] uppercase font-medium auth-button-text flex items-center justify-center transition-opacity hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-[var(--auth-primary)] focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  type?: "button" | "submit" | "reset";
}

export default function Button({
  children,
  type = "button",
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`${BUTTON_CLASS} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

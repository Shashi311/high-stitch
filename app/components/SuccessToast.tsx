"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";

const TOAST_BG = "#00392a";
const AUTO_DISMISS_MS = 5000;
const TOAST_Z_INDEX = 9999;

export type SuccessToastProps = {
  visible: boolean;
  title: string;
  description: string;
  onClose: () => void;
  autoDismissMs?: number;
};

export default function SuccessToast({
  visible,
  title,
  description,
  onClose,
  autoDismissMs = AUTO_DISMISS_MS,
}: SuccessToastProps) {
  useEffect(() => {
    if (!visible) return;
    const t = setTimeout(onClose, autoDismissMs);
    return () => clearTimeout(t);
  }, [visible, autoDismissMs, onClose]);

  if (!visible) return null;

  const toastEl = (
    <div
      className="fixed left-3 right-3 top-3 flex items-center gap-4 rounded-2xl px-4 py-3 shadow-lg sm:left-auto sm:right-6 sm:top-6 sm:max-w-[420px]"
      style={{ backgroundColor: TOAST_BG, zIndex: TOAST_Z_INDEX }}
      role="alert"
      aria-live="polite"
    >
      <div className="flex h-10 w-10 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full border-2 border-white">
        <svg
          width="18"
          height="14"
          viewBox="0 0 18 14"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden
        >
          <path
            d="M1 7.5L6 12.5L17 1.5"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div className="min-w-0 flex-1">
        <p
          className="text-white whitespace-nowrap text-[15px] sm:text-[18px]"
          style={{
            fontFamily: "var(--font-garet-light)",
            fontWeight: 600,
          }}
        >
          {title}
        </p>
        <p
          className="mt-0.5 text-white/80 text-[13px] sm:text-[15px]"
          style={{
            fontFamily: "var(--font-garet-light)",
            fontWeight: 300,
            lineHeight: "1.4",
          }}
        >
          {description}
        </p>
      </div>
      <button
        type="button"
        onClick={onClose}
        className="flex h-9 w-9 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full border-2 border-white text-white transition-opacity hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-white/50"
        aria-label="Close"
      >
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden
        >
          <path
            d="M1 1L11 11M11 1L1 11"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </div>
  );

  if (typeof document === "undefined") return toastEl;
  return createPortal(toastEl, document.body);
}

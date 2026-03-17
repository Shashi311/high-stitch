"use client";

import SuccessToast from "../SuccessToast";
import { useWaitlistSubmit } from "../../hooks/useWaitlistSubmit";

const TOAST_TITLE = "Thank you!";
const TOAST_DESCRIPTION =
  "You're on the waitlist.";

export type WaitlistEmailFormVariant = "hero" | "connect";

export type WaitlistEmailFormProps = {
  variant: WaitlistEmailFormVariant;
  placeholder?: string;
  buttonLabel?: string;
  buttonIconSrc?: string;
};

export default function WaitlistEmailForm({
  variant,
  placeholder = "Enter your work mail",
  buttonLabel = "Join the waitlist",
  buttonIconSrc,
}: WaitlistEmailFormProps) {
  const {
    email,
    isValid,
    loading,
    showToast,
    setShowToast,
    handleEmailChange,
    handleSubmit,
    canSubmit,
  } = useWaitlistSubmit();

  const isConnect = variant === "connect";

  const inputClassName = isConnect
    ? `flex-1 rounded-full border bg-white px-4 py-3.5 text-gray-800 placeholder-[#B6B6B6]
       focus:outline-none min-h-[52px]
       ${isValid ? "border-gray-300 focus:ring-2 focus:ring-white/50" : "border-red-500 ring-2 ring-red-400"}`
    : `flex-1 rounded-full border bg-white px-4 py-3.5 text-gray-800 placeholder-[#B6B6B6]
       focus:outline-none min-h-[52px]
       ${isValid ? "border-gray-300 focus:ring-2 focus:ring-[#00392a]" : "border-red-500 ring-2 ring-red-400"}`;

  const buttonClassName = isConnect
    ? `px-8 py-3.5 rounded-full font-bold uppercase text-xs flex items-center justify-center gap-2 min-h-[52px] whitespace-nowrap
       ${canSubmit ? "bg-[#004d3d] text-white shadow-lg hover:bg-[#00392a]" : "bg-[#004d3d]/60 text-white/70 cursor-not-allowed"}`
    : `px-6 py-3.5 rounded-full font-bold uppercase text-xs flex items-center justify-center gap-2 min-h-[52px] whitespace-nowrap
       ${canSubmit ? "bg-[#00392a] text-white" : "bg-[#002F26] text-white cursor-not-allowed"}`;

  return (
    <>
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
        <input
          type="email"
          placeholder={placeholder}
          value={email}
          onChange={handleEmailChange}
          className={inputClassName}
          style={{
            fontFamily: "var(--font-garet-regular)",
            fontWeight: 400,
            fontSize: "clamp(1rem, 2vw, 20px)",
            lineHeight: "100%",
            color: "#717173",
          }}
           aria-invalid={!isValid}
          aria-describedby={!isValid ? "email-error" : undefined}
          
          

        />
        <button
          type="button"
          onClick={handleSubmit}
          disabled={!canSubmit}
          className={buttonClassName}
          style={{ fontFamily: "var(--font-garet-regular)",fontWeight: 700,fontSize: "clamp(1rem, 2vw, 16px)", }}
        >
          {!loading && buttonIconSrc && (
            <img src={buttonIconSrc} width={30} height={30} alt="" />
          )}
          {loading ? "..." : buttonLabel}
        </button>
      </div>
      <SuccessToast
        visible={showToast}
        title={TOAST_TITLE}
        description={TOAST_DESCRIPTION}
        onClose={() => setShowToast(false)}
      />
    </>
  );
}

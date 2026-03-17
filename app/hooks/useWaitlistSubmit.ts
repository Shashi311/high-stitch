"use client";

import { useState, useCallback } from "react";
import { validateEmail } from "../utils/emailValidation";
import {
  WAITLIST_EMAIL_API_BASE,
  WAITLIST_EMAIL_API_PATH,
} from "../constants/waitlist";

export type UseWaitlistSubmitReturn = {
  email: string;
  isValid: boolean;
  loading: boolean;
  showToast: boolean;
  setShowToast: (v: boolean) => void;
  handleEmailChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: () => Promise<void>;
  canSubmit: boolean;
};

/**
 * Shared waitlist submit logic: email state, validation, API call, success toast.
 * email: current input value. isValid: show error state when false. loading: request in progress.
 * showToast / setShowToast: control success toast. canSubmit: validateEmail(email) && !loading.
 */
export function useWaitlistSubmit(): UseWaitlistSubmitReturn {
  const [email, setEmail] = useState("");
  const [isValid, setIsValid] = useState(true);
  const [loading, setLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const handleEmailChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      setEmail(value);
      setIsValid(value === "" || validateEmail(value));
    },
    []
  );

  const handleSubmit = useCallback(async () => {
    if (!validateEmail(email)) {
      setIsValid(false);
      return;
    }

    try {
      setLoading(true);
      setShowToast(false);

      const encodedEmail = encodeURIComponent(email);
      const url = `${WAITLIST_EMAIL_API_BASE}${WAITLIST_EMAIL_API_PATH}?to=${encodedEmail}`;

      const res = await fetch(url, {
        method: "GET",
      });

      const data = await res.json();

      if (data?.success) {
        setEmail("");
        setIsValid(true);
        setShowToast(true);
      }
    } catch (err) {
      if (err instanceof Error) {
        console.error("[useWaitlistSubmit]", err.message, { email: email ? "[REDACTED]" : "" });
      }
    } finally {
      setLoading(false);
    }
  }, [email]);

  const canSubmit = validateEmail(email) && !loading;

  return {
    email,
    isValid,
    loading,
    showToast,
    setShowToast,
    handleEmailChange,
    handleSubmit,
    canSubmit,
  };
}

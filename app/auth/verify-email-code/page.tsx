"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import AuthLayout from "../components/AuthLayout";
import Button from "../../components/ui/Button";
import OtpInput from "../../components/ui/OtpInput";
import { AUTH_ROUTES } from "../constants/authRoutes";
import { handleVerifyCodeForm } from "../utils/authFormHandlers";

const PLACEHOLDER_EMAIL = "maliaxxx@yahoo.com";

export default function VerifyEmailCodePage() {
  const router = useRouter();
  const [code, setCode] = useState("");

  const onSubmit = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      handleVerifyCodeForm({ code });
      router.push(AUTH_ROUTES.PERSONAL_INFORMATION);
    },
    [code, router]
  );

  return (
    <AuthLayout>
      <h1 className="auth-heading text-center mb-3">SECURE YOUR ACCOUNT WITH</h1>
      <h1 className="auth-heading text-center mb-6">HIGH STITCH</h1>
      <p className="auth-subtext text-center mb-2">
        Code sent to{" "}
        <Link
          href={AUTH_ROUTES.SIGNUP}
          className="text-[var(--auth-primary)] underline"
        >
          {PLACEHOLDER_EMAIL}
        </Link>
      </p>
      <p className="input-label-text text-center my-6">ENTER THE CODE HERE !</p>
      <form onSubmit={onSubmit} className="flex flex-col gap-10">
        <OtpInput value={code} onChange={setCode} length={6} />
        <div className="flex justify-center">
          <button
            type="button"
            className="auth-subtext text-[var(--auth-primary)] underline uppercase cursor-pointer"
            onClick={() => setCode("")}
          >
            RESEND CODE
          </button>
        </div>
        <Button type="submit">SUBMIT</Button>
      </form>
      <p className="auth-subtext text-center mt-12">
        By continuing, you agree to our{" "}
        <Link href="#" className="text-[var(--auth-primary)] underline">
          Terms of Service
        </Link>{" "}
        and{" "}
        <Link href="#" className="text-[var(--auth-primary)] underline">
          Privacy Policy
        </Link>
        .
      </p>
    </AuthLayout>
  );
}

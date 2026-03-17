"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import AuthLayout from "../components/AuthLayout";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import { AUTH_ROUTES } from "../constants/authRoutes";
import { handleForgotPasswordForm } from "../utils/authFormHandlers";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");

  const onSubmit = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      handleForgotPasswordForm({ email });
    },
    [email]
  );

  return (
    <AuthLayout>
      <h1 className="auth-heading text-center mb-3">RECOVER YOUR ACCESS TO</h1>
      <h1 className="auth-heading text-center mb-6">HIGH STITCH</h1>
      <p className="auth-subtext text-center px-10 mb-10 left-0">
        Enter your email address below and we&apos;ll send you a link to reset
        your password.
      </p>
      <form onSubmit={onSubmit} className="flex flex-col gap-10">
        <Input
          label="E-MAIL"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoComplete="email"
        />
        <Button type="submit">SEND RESET LINK</Button>
      </form>
      <p className="auth-subtext text-center mt-10">
        <Link
          href={AUTH_ROUTES.LOGIN}
          className="text-[var(--auth-primary)] font-medium"
        >
          Return to Login
        </Link>
      </p>
    </AuthLayout>
  );
}

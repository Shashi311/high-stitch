"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import AuthLayout from "../components/AuthLayout";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import { AUTH_ROUTES } from "../constants/authRoutes";
import { handleLoginForm } from "../utils/authFormHandlers";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmit = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      handleLoginForm({ email, password });
    },
    [email, password]
  );

  return (
    <AuthLayout>
      <h1 className="auth-heading mb-3">WELCOME BACK TO</h1>
       <h1 className="auth-heading mb-6">HIGH STITCH</h1>
      <p className="auth-subtext mb-10">
        Continue building and controlling your embroidery personalization
        experience.
      </p>
      <form onSubmit={onSubmit} className="flex flex-col gap-6">
        <Input
          label="E-MAIL"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoComplete="email"
        />
        <Input
          label="PASSWORD"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          autoComplete="current-password"
        />
        <div className="flex justify-end">
          <Link
            href={AUTH_ROUTES.FORGOT_PASSWORD}
            className="auth-forget-password-text text-[var(--auth-primary)] underline"
          >
            Forgot Password?
          </Link>
        </div>
        <Button type="submit">LOG IN</Button>
      </form>
      <p className="auth-subtext text-center mt-6">
        Don&apos;t have an account?{" "}
        <Link
          href={AUTH_ROUTES.SIGNUP}
          className="text-[var(--auth-primary)] font-bold "
        >
          SIGNUP
        </Link>
      </p>
    </AuthLayout>
  );
}

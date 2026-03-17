"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import AuthLayout from "../components/AuthLayout";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import { AUTH_ROUTES } from "../constants/authRoutes";
import { handleSignupForm } from "../utils/authFormHandlers";

export default function SignupPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmit = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      handleSignupForm({ fullName, email, password });
      router.push(AUTH_ROUTES.VERIFY_EMAIL_CODE);
    },
    [fullName, email, password, router]
  );

  return (
    <AuthLayout>
      <h1 className="auth-heading mb-3 text-left">GET STARTED WITH</h1>
      <h1 className="auth-heading mb-6 text-left">HIGH STITCH</h1>
      <p className="auth-subtext mb-10">
        Create an account to configure your brand and products.
      </p>
      <form onSubmit={onSubmit} className="flex flex-col gap-6">
        <Input
          label="FULL NAME"
          type="text"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
          autoComplete="name"
        />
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
          autoComplete="new-password"
        />
        <Button type="submit" className="mt-4">CONTINUE</Button>
      </form>
      <p className="auth-subtext text-center mt-10">
        Already have an account?{" "}
        <Link
          href={AUTH_ROUTES.LOGIN}
          className="text-[var(--auth-primary)] font-bold"
        >
          LOGIN
        </Link>
      </p>
    </AuthLayout>
  );
}

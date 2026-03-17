"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import AuthLayout from "../components/AuthLayout";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import { AUTH_ROUTES } from "../constants/authRoutes";
import { handlePersonalInfoForm } from "../utils/authFormHandlers";

export default function PersonalInformationPage() {
  const [companyName, setCompanyName] = useState("");
  const [companyWebsiteUrl, setCompanyWebsiteUrl] = useState("");
  const [vatId, setVatId] = useState("");

  const onSubmit = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      handlePersonalInfoForm({
        companyName,
        companyWebsiteUrl,
        vatId,
      });
    },
    [companyName, companyWebsiteUrl, vatId]
  );

  return (
    <AuthLayout>
      <h1 className="auth-heading mb-3">BUILD YOUR BRAND</h1>
      <h1 className="auth-heading mb-6">PERSONALIZATION SYSTEM</h1>
      <p className="auth-subtext mb-10">
        Set up your account to define brand assets and embroidery
        personalization rules.
      </p>
      <form onSubmit={onSubmit} className="flex flex-col gap-6">
        <Input
          label="COMPANY NAME"
          type="text"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
          required
          autoComplete="organization"
        />
        <Input
          label="COMPANY WEBSITE URL"
          type="url"
          value={companyWebsiteUrl}
          onChange={(e) => setCompanyWebsiteUrl(e.target.value)}
          required
          autoComplete="url"
          placeholder="https://"
        />
        <Input
          label="VAT ID"
          type="text"
          value={vatId}
          onChange={(e) => setVatId(e.target.value)}
          autoComplete="off"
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

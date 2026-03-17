"use client";

import { ReactNode } from "react";
import AuthLogoSection from "./AuthLogoSection";

export interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-[var(--auth-bg-page)] flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-[650px] lg:max-w-[1324px] flex flex-col lg:flex-row items-center justify-center gap-4 lg:gap-6">
        <section
          className="w-full lg:w-[650px] lg:h-[824px] lg:min-h-[824px] flex flex-col justify-center p-6 sm:p-8 order-2 lg:order-1 bg-white border border-dashed border-[var(--auth-input-border)] min-h-[320px] rounded-[30px] shrink-0"
          aria-label="Form"
        >
          {children}
        </section>
        <aside
          className="w-full lg:w-[650px] lg:h-[824px] lg:min-h-[824px] order-1 lg:order-2 rounded-[30px] overflow-hidden shrink-0"
          aria-label="Branding"
        >
          <AuthLogoSection />
        </aside>
      </div>
    </div>
  );
}

"use client";

import Image from "next/image";

const LOGO_SRC = "/assets/auth/logo_with_icon-1.png";
const TAGLINE = "PERSONALIZATION SOLUTION FOR FASHION E-COMMERCE";

export default function AuthLogoSection() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-10 px-6 bg-[var(--auth-primary)] h-full min-h-[280px] lg:min-h-0">
      <Image
        src={LOGO_SRC}
        alt="HighStitch"
        width={436}
        height={180}
        className="object-contain w-auto h-auto max-h-[80px]"
        priority
      />
      <p className="text-white/90 text-center auth-logo-subtext text-sm max-w-[353px]">
        {TAGLINE}
      </p>
    </div>
  );
}

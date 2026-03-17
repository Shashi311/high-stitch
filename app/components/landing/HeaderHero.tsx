"use client";

import WaitlistEmailForm from "./WaitlistEmailForm";

const HERO_VIDEO_SRC = "https://res.cloudinary.com/do0n087hi/video/upload/v1772961474/Video.794608763.194694_iy3suk.mp4";
const ICON_WAITLIST_SRC = "/assets/landing/icon-waitlist.svg";

export default function HeaderHero() {
  return (
    <section className="bg-[var(--landing-beige)] flex flex-col overflow-hidden">
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-8 sm:py-10 md:py-12 flex flex-col xl:flex-row gap-6 md:gap-10 lg:gap-12 items-center md:justify-between min-w-0">
        <div className="flex-1 min-w-0 w-full max-w-[573px] space-y-5 sm:space-y-6 text-center md:text-left">
          {/* HEADING */}
          <h1
            className="uppercase font-[700]"
            style={{
              fontFamily: "var(--font-placard)",
              fontSize: "clamp(2rem, 8vw, 100px)",
              lineHeight: "1.2",
              letterSpacing: "0px",
              color: "#00392A",
            }}
          >
            B2B BESPOKE
            <br />
            MANAGEMENT,
            <br />
            SIMPLIFIED.
          </h1>

          {/* DESCRIPTION */}
          <p
            className="text-[#374151] leading-relaxed w-full max-w-[34rem]"
            style={{
              fontFamily: "var(--font-garet-regular)",
              fontWeight: 400,
              fontSize: "clamp(0.875rem, 2vw, 22px)",
              lineHeight: "1.5",
              color: "#717173",
            }}
          >
            A cloud-based platform revolutionizing how fashion + lifestyle
            brands manage personalized orders from site setup to order
            fulfillment.
          </p>

          <div className="flex justify-center md:justify-start w-full">
          <WaitlistEmailForm
            variant="hero"
            placeholder="Enter your work mail"
            buttonLabel="Join the waitlist"
            buttonIconSrc={ICON_WAITLIST_SRC}
          />
          </div>
        </div>

        {/* VIDEO BLOCK */}
        <div className="flex-1 w-full max-w-[573px] lg:max-w-[36rem] mx-auto aspect-[3/4] rounded-xl bg-gray-200 overflow-hidden shrink-0 min-w-0">
          <video
            src={HERO_VIDEO_SRC}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover rounded-xl"
          />
        </div>
      </div>
    </section>
  );
}

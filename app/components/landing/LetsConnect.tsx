"use client";

import { useState, useEffect } from "react";
import WaitlistEmailForm from "./WaitlistEmailForm";

const MOBILE_BREAKPOINT_PX = 768;

const ICON_SIGNUP_SRC = "/assets/landing/icon-waitlist.svg";
const ICON_FOLLOW_SRC = "/assets/landing/icon-follow.svg";

const RIBBON_TEXT = "HIGH STITCH";
const REPEAT_COUNT = 40;
const RIBBON_ZONE_HEIGHT_PX = 120;
const RIBBON_ZONE_HEIGHT_MOBILE_PX = 64;
const GAP_STRIP_TO_CONTENT_PX = 116;
const GAP_STRIP_TO_CONTENT_MOBILE_PX = 140;
const RIBBON_STRIP_PADDING_PX = 15;
const CONTENT_PADDING_TOP_PX = RIBBON_ZONE_HEIGHT_PX + GAP_STRIP_TO_CONTENT_PX+RIBBON_STRIP_PADDING_PX;
const CONTENT_PADDING_BOTTOM_PX = RIBBON_ZONE_HEIGHT_PX + GAP_STRIP_TO_CONTENT_PX;
const CONTENT_PADDING_TOP_MOBILE_PX = RIBBON_ZONE_HEIGHT_MOBILE_PX + GAP_STRIP_TO_CONTENT_MOBILE_PX;
const CONTENT_PADDING_BOTTOM_MOBILE_PX = RIBBON_ZONE_HEIGHT_MOBILE_PX + GAP_STRIP_TO_CONTENT_MOBILE_PX;

// Ribbon Component

function RibbonStrip({
  direction,
  rotation,
  bgColor,
  animationDuration,
  yOffset,
  compact = false,
}: {
  direction: "left" | "right";
  rotation: number;
  bgColor: string;
  animationDuration: string;
  yOffset: number;
  compact?: boolean;
}) {
  const animName =
    direction === "left" ? "ribbonScrollLeft" : "ribbonScrollRight";
  const stripHeight = compact ? 36 : 56;
  const fontSize = compact ? 22 : 36;
  const padding = compact ? "4px 14px" : "8px 24px";
  const lineHeight = compact ? "22px" : "36px";

  return (
    <div
      className="absolute pointer-events-none ribbon-strip"
      style={{
        top: `${yOffset}px`,
        left: "50%",
        width: "300%",
        height: `${stripHeight}px`,
        transform: `translateX(calc(-50% + 40px)) rotate(${rotation}deg)`,
        transformOrigin: "center center",
        backgroundColor: bgColor,
        overflow: "hidden",
      }}
    >
      <div
        className="flex whitespace-nowrap h-full items-center"
        style={{
          animation: `${animName} ${animationDuration} linear infinite`,
        }}
      >
        {Array.from({ length: REPEAT_COUNT * 2 }).map((_, i) => (
          <span
            key={i}
            style={{
              color: "#00392A",
              fontSize: `${fontSize}px`,
              fontWeight: 700,
              padding,
              lineHeight,
              fontFamily:
                '"Oswald","Barlow Condensed","Roboto Condensed","Arial Narrow",sans-serif',
            }}
          >
            {RIBBON_TEXT}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function LetsConnect() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT_PX - 1}px)`);
    setIsMobile(mq.matches);
    const handler = () => setIsMobile(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const PADDING_TOP_MOBILE = 140;
  const PADDING_BOTTOM_MOBILE = 140;
  const ribbonZoneHeight = isMobile ? RIBBON_ZONE_HEIGHT_MOBILE_PX : RIBBON_ZONE_HEIGHT_PX;
  const contentPaddingTop = isMobile ? PADDING_TOP_MOBILE : CONTENT_PADDING_TOP_PX;
  const contentPaddingBottom = isMobile ? PADDING_BOTTOM_MOBILE : CONTENT_PADDING_BOTTOM_PX;
  const minHeight= isMobile? "auto":"100vh";
  return (
    <section
      className="relative overflow-hidden min-w-0"
      style={{ backgroundColor: "#00392a", minHeight: minHeight }}
    >
      <style>{`
        @keyframes ribbonScrollLeft {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes ribbonScrollRight {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
      `}</style>

      {/* ===================== TOP RIBBONS ===================== */}
      <div className="absolute top-0 left-0 right-0 pointer-events-none" style={{ height: `${ribbonZoneHeight}px` }}>
        <RibbonStrip
          direction="left"
          rotation={-4.8}
          bgColor="#BDBED4"
          animationDuration="56s"
          yOffset={isMobile ? 8 : 18}
          compact={isMobile}
        />
        <RibbonStrip
          direction="right"
          rotation={4.8}
          bgColor="#FFFFFF"
          animationDuration="52s"
          yOffset={isMobile ? 18 : 35}
          compact={isMobile}
        />
      </div>

      {/* ================= CONTENT ================= */}
      <div
        className="relative z-10 flex flex-col items-center text-center px-6 w-full max-w-5xl mx-auto min-w-0"
        style={{
          paddingTop: `${contentPaddingTop}px`,
          paddingBottom: `${contentPaddingBottom}px`,
        }}
      >
        {/* Figma top spacing → approx pt-48 */}
        <p
          className="max-w-2xl md:max-w-[42rem] mb-10 text-center mx-auto"
          style={{
            fontFamily: "var(--font-garet-light)",
            fontWeight: 300,
            fontSize: "20px",
            lineHeight: "100%",
            color: "#F6F5F1",
          }}
        >
          We’re passionate about supporting brands and creating an <br /> elevated bespoke experience.
        </p>


        <h2
          className="uppercase mb-10 sm:mb-14"
          style={{
            color: "#ffffff",
            fontWeight: 700,
            fontFamily: "var(--font-placard)",
            fontSize: "clamp(2rem, 8vw, 128px)",
            lineHeight: "0.9375",
            letterSpacing: "0%",
          }}
        >
          LET&apos;S CONNECT
        </h2>

        <div className="flex flex-col items-center justify-center gap-8 w-full">
          <div className="w-full max-w-md mx-auto flex flex-col items-center">
            <WaitlistEmailForm
              variant="connect"
              placeholder="Enter your work mail"
              buttonLabel="Join the waitlist"
              buttonIconSrc={ICON_SIGNUP_SRC}
            />
          </div>

          <a
            href="https://www.instagram.com/highstitch.co/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-white text-[#00392a] rounded-full px-8 py-3.5 uppercase hover:opacity-90"
            style={{
              fontFamily: "var(--font-garet-bold)",
              fontWeight: 700,
              fontSize: "16px",
              lineHeight: "100%",
              letterSpacing: "0%",
            }}
          >
            Follow us @highstitch.co
            <img src={ICON_FOLLOW_SRC} alt="" className="w-6 h-6" />
          </a>
        </div>
      </div>

      {/* ===================== BOTTOM RIBBONS ===================== */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none" style={{ height: `${ribbonZoneHeight}px` }}>
        <RibbonStrip
          direction="right"
          rotation={-4.8}
         bgColor="#BDBED4"
          animationDuration="54s"
          yOffset={isMobile ? -6 : -10}
          compact={isMobile}
        />
        <RibbonStrip
          direction="left"
          rotation={4.8}
          
          bgColor="#FFFFFF"
          animationDuration="50s"
          yOffset={isMobile ? 2 : 7}
          compact={isMobile}
        />
      </div>
    </section>
  );
}
"use client";

import { useState, useEffect } from "react";

const DESKTOP_BREAKPOINT_PX = 768;

const FEATURE_1_SRC = "/assets/landing/feature-shopify-integration.svg";
const FEATURE_2_SRC = "/assets/landing/feature-drag-drop.svg";
const FEATURE_3_SRC = "/assets/landing/feature-auto-file.svg";

const OFF_WHITE = "#f6f5f1";
const PRIMARY_GREEN = "#00392a";

const FEATURES = [
  {
    title: "SHOPIFY / ERP NATIVE INTEGRATION",
    descLine1: "Seamlessly connecting to your",
    descLine2: "existing workflows.",
    imageSrc: FEATURE_1_SRC,
    imageSrc2: FEATURE_1_SRC,
  },
  {
    title: "DRAG AND DROP PLACEMENT PLAYGROUND",
    descLine1: "To easily manage custom options",
    descLine2: "across 1000s of SKUs.",
    imageSrc: FEATURE_2_SRC,
    imageSrc2: FEATURE_2_SRC,
  },
  {
    title: "AUTOMATIC FILE CREATION",
    descLine1: "For embroidery, engraving, printing,",
    descLine2: "and embossing.",
    imageSrc: FEATURE_3_SRC,
    imageSrc2: FEATURE_3_SRC,
  },
];

export default function BehindTheSeams() {
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(`(min-width: ${DESKTOP_BREAKPOINT_PX}px)`);
    setIsDesktop(mq.matches);
    const handler = () => setIsDesktop(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const handleMouseEnter = (key: string) => {
    if (isDesktop) setHoveredKey(key);
  };

  const handleMouseLeave = () => {
    if (isDesktop) setHoveredKey(null);
  };

  return (
    <section
      className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 overflow-hidden"
      style={{ backgroundColor: OFF_WHITE }}
    >
      <div className="max-w-7xl mx-auto min-w-0">
        <div className="mb-10 sm:mb-14 md:mb-16 text-center md:text-left">
          <h2
            className="uppercase font-bold w-full max-w-[90%] min-w-0 mx-auto md:mx-0"
            style={{
              fontFamily: "var(--font-placard)",
              color: PRIMARY_GREEN,
              fontSize: "clamp(2rem, 10vw, 100px)",
              lineHeight: "1.15",
            }}
          >
            BEHIND THE SEAMS
          </h2>

          <p
            className="uppercase font-bold mt-2 w-full max-w-[90%] min-w-0 mx-auto md:mx-0"
            style={{
              fontFamily: "var(--font-placard)",
              fontSize: "clamp(1rem, 3.5vw, 2.5rem)",
              lineHeight: "1.2",
              color: PRIMARY_GREEN,
            }}
          >
            AN INTUITIVE INTERFACE,
            <br />
            SUPPORTING ALL TYPES OF PERSONALIZATION.
          </p>
        </div>

        <div className="flex flex-col md:flex-row justify-around items-center md:items-stretch gap-6 sm:gap-8 md:gap-10 min-w-0">
          {FEATURES.map((feature) => (
            <article
              key={feature.title}
              className="rounded-2xl overflow-hidden flex flex-col text-center min-w-0 w-full max-w-[360px] md:max-w-none flex-1 p-4 sm:p-5 md:px-6 md:py-7 transition-transform duration-300 ease-out hover:scale-[1.02]"
              style={{
                backgroundColor: PRIMARY_GREEN,
                color: OFF_WHITE,
              }}
              onMouseEnter={() => handleMouseEnter(feature.title)}
              onMouseLeave={handleMouseLeave}
            >
              <div
                className="flex items-center justify-center text-center px-0 py-2 sm:py-3"
              >
                <h3
                  className="uppercase max-w-[20ch]"
                  style={{
                    fontFamily: "var(--font-garet-bold)",
                    fontWeight: 700,
                    fontSize: "clamp(0.875rem, 1.6vw, 20px)",
                    lineHeight: "100%",
                    letterSpacing: "0%",
                    marginBottom: "5%",
                  }}
                >
                  {feature.title}
                </h3>
              </div>

              <div
                className="mb-3 sm:mb-4 flex items-center justify-center h-[120px] sm:h-[160px] md:h-[228px] cursor-pointer overflow-visible"
                style={{
                  padding: "12px",
                  perspective: "1000px",
                }}
              >
                <div
                  className="relative w-full h-full"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <div
                    className="absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-in-out"
                    style={{
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                      transform:
                        isDesktop && hoveredKey === feature.title
                          ? "rotateY(180deg)"
                          : "rotateY(0deg)",
                    }}
                  >
                    <img
                      src={feature.imageSrc}
                      alt={feature.title}
                      className="object-contain h-full w-auto mx-auto"
                      loading="lazy"
                    />
                  </div>
                  <div
                    className="absolute inset-0 flex items-center justify-center rounded-lg transition-transform duration-500 ease-in-out"
                    style={{
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                      backgroundColor: PRIMARY_GREEN,
                      transform:
                        isDesktop && hoveredKey === feature.title
                          ? "rotateY(0deg)"
                          : "rotateY(180deg)",
                    }}
                  >
                    <img
                      src={feature.imageSrc2}
                      alt=""
                      className="object-contain h-full w-auto mx-auto"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>

              <p
                className="leading-relaxed text-sm sm:text-base"
                style={{
                  fontFamily: "var(--font-garet-regular)",
                  fontWeight: 400,
                  color: "#BDBED4",
                }}
              >
                {feature.descLine1}
                <br />
                {feature.descLine2}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}


"use client";

const RIBBON_ITEMS = 8;

export default function HighStitchRibbon() {
  return (
    <>
      <div
        className="absolute inset-x-0 top-0 py-4 overflow-hidden pointer-events-none"
        aria-hidden
      >
        <div className="landing-ribbon-layer opacity-90">
          {Array.from({ length: RIBBON_ITEMS * 2 }).map((_, i) => (
            <span
              key={i}
              className="landing-ribbon-text text-sm text-[var(--landing-primary)] bg-white px-3 py-1 shadow-sm"
              style={{
                transform: "rotate(-5deg)",
                fontFamily: "var(--font-garet)",
              }}
            >
              High stitch
            </span>
          ))}
        </div>
      </div>
      <div
        className="absolute inset-x-0 top-0 py-5 overflow-hidden pointer-events-none"
        aria-hidden
      >
        <div
          className="landing-ribbon-layer landing-ribbon-layer--reverse opacity-70"
          style={{ animationDelay: "-8s" }}
        >
          {Array.from({ length: RIBBON_ITEMS * 2 }).map((_, i) => (
            <span
              key={i}
              className="landing-ribbon-text text-sm text-gray-800 bg-[var(--landing-muted)] px-3 py-1"
              style={{
                transform: "rotate(4deg)",
                fontFamily: "var(--font-garet)",
              }}
            >
              High stitch
            </span>
          ))}
        </div>
      </div>
    </>
  );
}

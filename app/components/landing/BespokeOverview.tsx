const BESPOKE_ICON_SRC = "/assets/landing/bespoke-icon.svg";
const BESPOKE_DIAGRAM_SRC = "/assets/landing/bespoke-diagram.svg";

export default function BespokeOverview() {
  return (
    <section className="bg-[#00392a] w-full overflow-hidden pt-8 sm:pt-10 md:pt-12 pb-16 sm:pb-20 md:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full min-w-0">
        {/* HEADING ROW — stacks on small screens */}

        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 mb-12 sm:mb-16 md:mb-20 text-center sm:text-left">

          {/* ICON — mobile centered + smaller */}
          <div className="flex justify-center sm:block w-full sm:w-auto">
            <img
              src={BESPOKE_ICON_SRC}
              alt=""
              className="
        mx-auto sm:mx-0 
        h-12                 /* mobile: smaller */
        sm:h-[72px] 
        lg:h-[90px] 
        w-auto 
        object-contain       /* prevent distortion */
      "
            />
          </div>

          {/* TEXT */}
          <p
            className="
      text-white 
      uppercase 
      font-bold 
      leading-[1.05] 
      tracking-[0] 
      min-w-0 
      text-center sm:text-left
    "
            style={{
              fontFamily: "var(--font-placard)",
              maxWidth: "100%",
              fontSize: "clamp(1.125rem, 3.5vw, 44px)",
              lineHeight: "1.05",
            }}
          >
            Build and manage your brand&apos;s
            <br />
            bespoke program with our user-friendly Shopify app
          </p>
        </div>

        {/* MAIN TWO-COLUMN — stacks on mobile, side-by-side on lg */}
        <div className="flex flex-col lg:flex-row lg:justify-around lg:items-start gap-10 lg:gap-8 min-w-0">
          <div className="flex justify-center min-w-0">
            <img
              src={BESPOKE_DIAGRAM_SRC}
              alt="Shopify and customization types"
              className="w-full max-w-[340px] sm:max-w-[420px] lg:max-w-[580px] h-auto object-contain"
            />
          </div>

          <h2
            className="text-white font-bold uppercase text-center lg:text-left min-w-0"
            style={{
              fontFamily: "var(--font-placard)",
              fontSize: "clamp(2rem, 8vw, 100px)",
              lineHeight: "1.15",
            }}
          >
            <span className="text-[#BDBED4] block">BUILT FOR</span>
            FASHION +
            <br />
            LIFESTYLE
            <br />
            <span className="text-[#BDBED4]">BRANDS</span>
          </h2>
        </div>
      </div>
    </section>
  );
}

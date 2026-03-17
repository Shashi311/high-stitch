import localFont from "next/font/local";

//  Placard Next — Wide Bold (Hero + Section Titles)
export const placardNext = localFont({
  src: [
    {
      path: "../public/fonts/placard-next/PlacardNext-WideBold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-placard",
});

//  Garet — Regular (Body text)
export const garetRegular = localFont({
  src: [
    {
      path: "../public/fonts/Garet/Garet-Regular.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-garet-regular",
});

//  Garet — Medium (Buttons)
export const garetMedium = localFont({
  src: [
    {
      path: "../public/fonts/Garet/Garet-Medium.woff2",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-garet-medium",
});

//  Garet — Bold (Emphasis)
export const garetBold = localFont({
  src: [
    {
      path: "../public/fonts/Garet/Garet-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-garet-bold",
});

//  Garet — Light (Subtle labels)
export const garetLight = localFont({
  src: [
    {
      path: "../public/fonts/Garet/Garet-Light.woff2",
      weight: "300",
      style: "normal",
    },
  ],
  variable: "--font-garet-light",
});

// OPTIONAL: If you want variable font too
export const garetVariable = localFont({
  src: [
    {
      path: "../public/fonts/Garet/Garet-Variable-Regular.woff2",
      weight: "100 900",
      style: "normal",
    },
  ],
  variable: "--font-garet-variable",
});
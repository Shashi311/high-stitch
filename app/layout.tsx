import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Oswald, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import CartDrawer from "./components/CartDrawer";
import Navbar from "./components/layout/Navbar";
// import localFont from "next/font/local";
import {
  placardNext,
  garetRegular,
  garetMedium,
  garetBold,
  garetLight,
  garetVariable,
} from "../app/fonts";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});



export const metadata: Metadata = {
  title: "Highstitch – B2B Bespoke Management",
  description:
    "Cloud-based platform for fashion + lifestyle brands to manage personalized orders from site setup to order fulfillment.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {/* <body
        className={`${geistSans.variable} ${geistMono.variable} ${oswald.variable} ${plusJakarta.variable} antialiased`}
      > */}
       {/* <body className={`${placardNext.variable}`}> */}
       <body  className={`
          ${placardNext.variable}
          ${garetRegular.variable}
          ${garetMedium.variable}
          ${garetBold.variable}
          ${garetLight.variable}
          ${garetVariable.variable}
        `}>
        <CartProvider>
           <Navbar />
          {children}

          {/* Drawer stays global */}
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}

import { Inter, Outfit } from "next/font/google";

export const outfitFont = Outfit({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const interFont = Inter({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-inter",
});

import { Outfit } from "next/font/google";

export const outfitFont = Outfit({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["200", "300", "400", "500", "600", "800"],
});

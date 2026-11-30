import { Poppins, Vazirmatn } from "next/font/google";

export const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazirmatn",
  display: "swap",
});

/** Class names that expose both font variables to the CSS. */
export const fontVariables = `${poppins.variable} ${vazirmatn.variable}`;

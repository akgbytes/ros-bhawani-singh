import { Montagu_Slab, Outfit, Permanent_Marker } from "next/font/google";

/**
 * Body serif. This is the exact font used in Figma.
 */
export const montagu = Montagu_Slab({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-montagu",
});

/**
 * Stand-in for "CAPUT_TRIAL" (the dry-brush capitals in Figma).
 * To use the licensed font: put the file in src/app/fonts/ and replace this with
 *   localFont({ src: "./fonts/Caput.woff2", variable: "--font-brush-face" })
 * from "next/font/local".
 */
export const brush = Permanent_Marker({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-brush-face",
});

/**
 * Stand-in for "Roquen DEMO" (the heavy display capitals in Figma).
 * Outfit 800 sets within 1% of Roquen's line widths, so headings wrap as designed.
 * Swap the same way as above, keeping the "--font-display-face" variable.
 */
export const display = Outfit({
  subsets: ["latin"],
  weight: "800",
  variable: "--font-display-face",
});

import localFont from "next/font/local";

// BDO Grotesk (Lokal Container, SIL OFL 1.1; licence in app/fonts). The one
// family the redesign uses; see DESIGN.md.
export const bdoGrotesk = localFont({
  src: [
    { path: "../fonts/BDOGrotesk-Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/BDOGrotesk-Medium.woff2", weight: "500", style: "normal" },
    { path: "../fonts/BDOGrotesk-DemiBold.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-bdo",
  display: "swap",
});

// Old faces, still used by pages that haven't been restyled yet.
export const BitcountGridDouble = localFont({
  src: "../../public/BitcountGridDouble.ttf",
  variable: "--font-bitcount-grid-double",
  display: "swap",
});

export const Inter = localFont({
  src: "../../public/Inter.ttf",
  variable: "--font-inter",
  display: "swap",
});

import localFont from "next/font/local";

// Self-hosted, subset WOFF2 files (no request to Google at runtime).
export const display = localFont({
  src: [
    { path: "../fonts/Fraunces_400Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/Fraunces_400Regular_Italic.woff2", weight: "400", style: "italic" },
    { path: "../fonts/Fraunces_500Medium.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-display",
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
});

export const sans = localFont({
  src: [
    { path: "../fonts/PlusJakartaSans_400Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/PlusJakartaSans_500Medium.woff2", weight: "500", style: "normal" },
    { path: "../fonts/PlusJakartaSans_600SemiBold.woff2", weight: "600", style: "normal" },
    { path: "../fonts/PlusJakartaSans_700Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-sans",
  display: "swap",
  fallback: ["system-ui", "-apple-system", "Segoe UI", "sans-serif"],
});

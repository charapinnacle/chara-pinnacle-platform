import { Geist, Noto_Sans_Arabic } from "next/font/google";

// Served from our own origin at build time (font-src 'self'); latin-ext covers the names of European candidates and the
// letters of Lithuanian, Polish, Czech and German.
export const geist = Geist({ subsets: ["latin", "latin-ext"], variable: "--font-geist", display: "swap" });

// Geist has no Arabic letters. Not preloaded: the browser fetches it only for a page that shows Arabic text.
export const notoArabic = Noto_Sans_Arabic({ subsets: ["arabic"], variable: "--font-arabic", display: "swap", preload: false });

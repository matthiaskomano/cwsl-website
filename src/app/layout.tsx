import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://cwsl-liberia.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Community Workforce Solutions Liberia Inc. (CWSL) | Recruitment & Manpower Supply",
    template: "%s | Community Workforce Solutions Liberia Inc.",
  },
  description:
    "Community Workforce Solutions Liberia Incorporated provides reliable recruitment, manpower supply, and workforce development services connecting qualified Liberian talent with businesses driving industrial and economic growth.",
  keywords: [
    "Community Workforce Solutions Liberia",
    "CWSL Liberia",
    "Recruitment Liberia",
    "Manpower Supply Yekepa",
    "Nimba County Workforce Solutions",
    "Mining Recruitment Liberia",
    "Local Talent Liberia",
    "Industrial Staffing Liberia",
  ],
  authors: [{ name: "Community Workforce Solutions Liberia Incorporated" }],
  creator: "Community Workforce Solutions Liberia Incorporated",
  openGraph: {
    type: "website",
    locale: "en_LR",
    url: siteUrl,
    siteName: "Community Workforce Solutions Liberia Incorporated (CWSL)",
    title:
      "Community Workforce Solutions Liberia Inc. | Local Talent. Equal Opportunity. National Development.",
    description:
      "Connecting qualified Liberian talent with mining, construction, and industrial businesses across Nimba County and Liberia.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Community Workforce Solutions Liberia Inc. (CWSL)",
    description:
      "Reliable recruitment, manpower supply, and workforce development services in Liberia.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${plusJakartaSans.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-surface text-dark-text antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
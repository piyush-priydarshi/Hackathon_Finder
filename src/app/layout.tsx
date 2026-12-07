import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const spaceGrotesk = localFont({
  src: "../../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2",
  variable: "--font-space-grotesk",
  weight: "300 700",
  display: "swap",
});

const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://hackathon-finder.vercel.app";

const SITE_TITLE = "HACKFORGE — Find Your People. Build Your Team. Win Together.";
const SITE_DESCRIPTION =
  "Find hackathon teammates across your college or globally, match by technical skills and availability, and form balanced cross-college teams.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: SITE_TITLE,
    template: "%s | HACKFORGE",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "hackathon team finder",
    "find hackathon teammates",
    "student developer community",
    "cross-college hackathon teams",
    "HACKFORGE",
  ],
  openGraph: {
    type: "website",
    siteName: "HACKFORGE",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: "/",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#080808",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} dark h-full`}
    >
      <body className="min-h-dvh bg-[#080808] text-white antialiased selection:bg-[#E51B2B]/35 selection:text-white">
        {children}
      </body>
    </html>
  );
}

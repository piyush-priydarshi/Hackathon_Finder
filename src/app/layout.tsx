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

export const metadata: Metadata = {
  title: "HACKFORGE — Find Your People. Build Your Team. Win Together.",
  description:
    "Open-community hackathon team finder for college students, graduates, and independent developers. Discover teammates by college or globally, match by skills, form cross-college teams, and join hackathons.",
  keywords: [
    "hackathon team finder",
    "find hackathon teammates",
    "student developer community",
    "cross-college hackathon teams",
    "HACKFORGE",
  ],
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

import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = "https://khavoudom.com";
const shareDescription =
  "CS student & software developer from Cambodia building web apps with React, Vue, Next.js, and Python.";
const shareImage = {
  url: "/assets/oudom.jpg",
  width: 460,
  height: 460,
  alt: "Portrait of Khav Oudom (k.oudom, ខាវ)",
};

// SEO metadata carried over from the previous version of the site.
// The favicon comes from app/favicon.ico.
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Khav Oudom | Software Developer",
    template: "%s | Khav Oudom",
  },
  description:
    "Khav Oudom (k.oudom, ខាវ) is a CS student & software developer from Cambodia building web apps with React, Vue, Next.js, and Python.",
  keywords: [
    "Khav Oudom",
    "k.oudom",
    "Khav udom",
    "ខាវ",
    "ខាវ ឧត្ដម",
    "Khav Oudom software developer",
    "Cambodian web developer",
    "Khmer developer",
    "React developer Cambodia",
    "software developer Phnom Penh",
    "personal portfolio",
  ],
  authors: [{ name: "Khav Oudom", url: siteUrl }],
  creator: "Khav Oudom",
  publisher: "Khav Oudom",
  applicationName: "Khav Oudom Portfolio",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Khav Oudom",
    title: "Khav Oudom | Software Developer",
    description: shareDescription,
    locale: "en_US",
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Khav Oudom | Software Developer",
    description: shareDescription,
    images: [shareImage.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Same Google Fonts stylesheet as the original design, so type renders identically */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Noto+Sans+Khmer:wght@700&display=swap"
          rel="stylesheet"
        />
      </head>
      {/* Browser extensions (e.g. ColorZilla's cz-shortcut-listen) add attributes to <body>
          before React loads; this silences that harmless mismatch on <body> only. */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}

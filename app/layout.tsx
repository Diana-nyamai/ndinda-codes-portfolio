import type React from "react";
import GrainOverlay from "@/components/GrainOverlay";
import { ThemeProvider } from "@/components/theme-provider";
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "../styles/globals.css";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});
const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dianandinda.com"),
  title: {
    default: "Diana Ndinda — Software Engineer & Creative Developer",
    template: "%s | Diana Ndinda",
  },
  description:
    "Crafting digital experiences at the intersection of design and engineering. Based in Nairobi, Kenya.",
  keywords: [
    "Diana Ndinda Nyamai",
    "Software Engineer",
    "Creative Developer",
    "Frontend Developer",
    "Full Stack Developer",
    "React Developer",
    "Next.js Developer",
    "Nairobi",
    "Kenya",
    "Safaricom",
    "Web Development",
    "UI/UX",
  ],
  authors: [{ name: "Diana Ndinda", url: "https://ndindacodes.com/" }],
  creator: "Diana Ndinda",
  publisher: "Diana Ndinda",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Diana Ndinda — Software Engineer & Creative Developer",
    description:
      "Crafting digital experiences at the intersection of design and engineering",
    url: "https://ndindacodes.com/",
    siteName: "Diana Ndinda Portfolio",
    images: [
      {
        url: "https://dianandinda.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Diana Ndinda — Software Engineer & Creative Developer",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@dianandinda",
    creator: "@dianandinda",
    title: "Diana Ndinda — Software Engineer & Creative Developer",
    description:
      "Crafting digital experiences at the intersection of design and engineering",
    images: ["https://dianandinda.com/og-image.jpg"],
  },
  alternates: {
    canonical: "https://dianandinda.com/",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#fafaf9",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${plusJakartaSans.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://dianandinda.com/" />
        <script type="application/ld+json" suppressHydrationWarning>{`
          {
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Diana Ndinda",
            "url": "https://dianandinda.com/",
            "image": "https://dianandinda.com/og-image.jpg",
            "jobTitle": "Software Engineer & Creative Developer",
            "sameAs": [
              "https://github.com/Diana-nyamai",
              "https://www.linkedin.com/in/diana-nyamai-41694815a/",
              "https://www.instagram.com/ndinda_codes/"
            ]
          }
        `}</script>
      </head>
      <body className="font-sans antialiased overflow-x-hidden">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="relative overflow-hidden">
            <GrainOverlay />
            {children}
          </div>
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}

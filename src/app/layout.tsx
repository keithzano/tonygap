import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import {
  LocalBusinessJsonLd,
  WebsiteJsonLd,
  OrganizationJsonLd,
} from "@/components/seo/JsonLd";
import { ToastContainer } from "@/components/ui/toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tonygap.co.za"),
  title: {
    default: "TonyGAP | Premium Aluminium Windows & Doors | Cape Town",
    template: "%s | TonyGAP",
  },
  description:
    "Tony Glass & Aluminium Productions - Expert aluminium windows and doors in Cape Town. Custom designs, professional installation, repairs & maintenance. Get your free quote today!",
  keywords: [
    "aluminium windows",
    "aluminium doors",
    "sliding doors",
    "Cape Town",
    "window repairs",
    "door installation",
    "TonyGAP",
    "glass and aluminium",
    "window replacement",
    "door repairs",
    "Western Cape",
    "South Africa",
    "aluminium frames",
    "energy efficient windows",
  ],
  authors: [{ name: "Tony Glass & Aluminium Productions" }],
  creator: "Tony Glass & Aluminium Productions",
  publisher: "Tony Glass & Aluminium Productions",
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  alternates: {
    canonical: "https://tonygap.co.za",
  },
  openGraph: {
    title: "TonyGAP | Premium Aluminium Windows & Doors | Cape Town",
    description:
      "Expert aluminium windows and doors in Cape Town. Custom designs, professional installation, repairs & maintenance. Call +27 61 298 2047 for a free quote!",
    url: "https://tonygap.co.za",
    siteName: "TonyGAP - Tony Glass & Aluminium Productions",
    locale: "en_ZA",
    type: "website",
    images: [
      {
        url: "/images/logo.png",
        width: 800,
        height: 600,
        alt: "TonyGAP - Premium Aluminium Windows & Doors",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TonyGAP | Premium Aluminium Windows & Doors | Cape Town",
    description:
      "Expert aluminium windows and doors in Cape Town. Custom designs, professional installation, repairs & maintenance.",
    images: ["/images/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
  category: "Home Improvement",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <LocalBusinessJsonLd />
        <WebsiteJsonLd />
        <OrganizationJsonLd />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <ToastContainer />
      </body>
    </html>
  );
}

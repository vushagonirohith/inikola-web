import "./globals.css";
import type { Metadata } from "next";

import LenisProvider from "@/components/ui/LenisProvider";
import Navbar from "@/components/nav/Navbar";

export const metadata: Metadata = {
  title: {
    default: "Inikola",
    template: "%s • Inikola",
  },
  description:
    "Inikola builds human-centered AI products that simplify living, learning, and business through adaptive automation — reliable, calm, and responsible.",

  metadataBase: new URL("https://inikola.com"),

  openGraph: {
    title: "Inikola",
    description:
      "Human-centered AI products for smart living, education institutions, and business automation.",
    url: "https://inikola.com",
    siteName: "Inikola",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Inikola — Human-centered AI",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Inikola",
    description:
      "Human-centered AI products for smart living, education institutions, and business automation.",
    images: ["/opengraph-image"],
  },

  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.png", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <LenisProvider>
          <Navbar />
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import ServiceWorkerRegister from "@/components/ServiceWorkerRegister";
import "./globals.css";

// Fonts load straight from Google Fonts rather than via next/font: Next 15.2's
// font downloader crashes the build when Google serves a font file URL without a
// file extension ("Cannot read properties of null (reading '1')").
// Baloo 2 = chunky display face (headings, wordmark); Nunito = rounded body face.
const GOOGLE_FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;800&family=Nunito:wght@500;700;800;900&display=swap";

export const metadata: Metadata = {
  title: "Toes Down",
  description: "A Heads Up–style party game made for Aggies. Go Ags!",
  icons: {
    apple: "/icons/apple-touch-icon.png",
  },
  appleWebApp: {
    capable: true,
    title: "Toes Down",
    statusBarStyle: "black-translucent",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
  themeColor: "#022851",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={GOOGLE_FONTS_URL} />
      </head>
      <body>
        <ServiceWorkerRegister />
        <div className="app-shell">{children}</div>
      </body>
    </html>
  );
}

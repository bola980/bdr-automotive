import type { Metadata } from "next";
import "./globals.css";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import SiteNav from "@/components/SiteNav";

export const metadata: Metadata = {
  title: "BDR Automotive — Independent Auto Repair, Holliston, MA",
  description:
    "Bring it in. We'll show you what's wrong before we fix anything. ASE-certified shop on Washington Street in Holliston, MA. 4.9 stars, 395 Google reviews.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800;900&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        {/* First stage image, highest priority — the stage must show the
            shop on first paint, before the JS preload even starts. */}
        <link
          rel="preload"
          as="image"
          href="/bdr-automotive/images/hero.webp"
          fetchPriority="high"
        />
      </head>
      <body>
        <SmoothScrollProvider>
          <SiteNav />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
